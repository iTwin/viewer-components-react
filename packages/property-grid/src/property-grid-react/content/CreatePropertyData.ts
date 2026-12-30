/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { PropertyRecord, PropertyValueFormat, StandardTypeNames } from "@itwin/appui-abstract";
import { KOQ_RENDERER_NAME } from "@itwin/imodel-components-react";
import { transformContent } from "@itwin/presentation-content";
import { createDefaultValueFormatter, formatConcatenatedValue, parseFullClassName, TypedPrimitiveValue } from "@itwin/presentation-shared";
import { PropertyGridManager } from "../PropertyGridManager.js";

import type { Primitives, PropertyDescription, PropertyValue } from "@itwin/appui-abstract";
import type { PropertyCategory, PropertyData } from "@itwin/components-react";
import type { CategoryDefinition, PropertyGridEntry, ReadonlyContentDescriptor, ReadonlyField } from "@itwin/presentation-content";
import type { Content } from "@itwin/presentation-content-react";
import type { DeepReadonly, InstanceKey, NavigationValue, PrimitiveValue, PrimitiveValueDescriptor, Value, ValueDescriptor } from "@itwin/presentation-shared";

/**
 * Information about a property shown in the grid.
 * @internal
 */
export interface PropertyRow {
  /**
   * Field of the property. For related-instance members, the member's own field. For struct members and array items,
   * which have no field of their own, the field of the property that contains them.
   */
  field: ReadonlyField;
  /** Raw value; `undefined` when values differ between instances. */
  value: DeepReadonly<Value> | undefined;
  /** Formatted value, as shown in the grid. */
  displayValue: string;
  /** Instances the value belongs to. */
  instanceKeys: InstanceKey[];
}

const ROW_KEY = "property-grid-react:row";

/**
 * Associates the record with information about the property it shows. The information is stored in the record itself,
 * because the property grid shows copies of records, with different names for array items.
 * @internal
 */
export function setPropertyRow(record: PropertyRecord, row: PropertyRow): PropertyRecord {
  record.extendedData = { ...record.extendedData, [ROW_KEY]: row };
  return record;
}

/**
 * Returns information about the property shown by the given record, or its copy made by the property grid.
 * @internal
 */
export function getPropertyRow(record: PropertyRecord): PropertyRow | undefined {
  return record.extendedData?.[ROW_KEY];
}

/**
 * Name of the category of the content target's own properties.
 * @internal
 */
export const TARGET_CATEGORY_NAME = "/selected-item/";

const labelCollator = new Intl.Collator(undefined, { sensitivity: "base" });
const valueFormatter = createDefaultValueFormatter();

/**
 * Creates property data for the property grid from loaded content. Values of multiple instances are merged, values
 * are formatted, categories are nested as defined by the descriptor, and categories and records are sorted by label
 * with the content target's category first. Use `getPropertyRow` to get information about the property of a record.
 *
 * Like in the legacy property grid, properties of all instances are shown, including the ones that only some of the
 * instances have.
 * @internal
 */
export async function createPropertyData(content: Content): Promise<PropertyData> {
  const { entries } = transformContent({ descriptor: content.descriptor, items: content.items, config: { type: "propertyGrid", fields: "all" } });
  const tree = createCategoryTree(content.descriptor.categories);
  const records: PropertyData["records"] = {};
  for (const entry of entries) {
    const category = tree.get(getEntryCategory(entry));
    (records[category.name] ??= []).push(...(await createEntryRecords({ entry, contentItems: content.items })));
  }
  for (const categoryRecords of Object.values(records)) {
    categoryRecords.sort((lhs, rhs) => labelCollator.compare(lhs.property.displayLabel, rhs.property.displayLabel));
  }
  // the label is shown in the property grid header, which gets it from `loadInstanceInfo`
  return { label: PropertyRecord.fromString(""), categories: sortCategories(tree.roots), records };
}

/** Entries take their category from their field. All fields of a related instances entry share the same category. */
function getEntryCategory(entry: PropertyGridEntry): DeepReadonly<ReadonlyField["category"]> {
  return entry.kind === "field" ? entry.field.category : entry.fields[0].category;
}

/** Tells whether instances of the item's class have the field, the same way `transformContent` does. */
function isFieldApplicable(field: ReadonlyField, item: Content["items"][number]) {
  return field.kind === "external" || field.primaryClassNames.includes(item.primaryKey.className);
}

async function createEntryRecords(props: { entry: PropertyGridEntry; contentItems: Content["items"] }): Promise<PropertyRecord[]> {
  const { entry, contentItems } = props;
  if (entry.kind === "field") {
    const { field } = entry;
    const applicableItems = contentItems.filter((item) => isFieldApplicable(field, item));
    // like in the legacy property grid, related properties belong to the related instances rather than the content items
    const instanceKeys =
      field.kind === "property" && field.related
        ? applicableItems.flatMap((item) => item.getRelatedInstances(field).map(({ key }) => copyKey(key)))
        : applicableItems.map((item) => copyKey(item.primaryKey));
    const recordProps = { name: field.id, label: field.label, type: field.type, field, instanceKeys };
    // unless the entry varies, all items it applies to have equal values, and the rest have no values
    const value = entry.values.find((itemValue) => itemValue !== undefined);
    // like in the legacy property grid, a value that only some of the instances have differs between instances
    const isValueOfSomeItems = applicableItems.length < contentItems.length && value !== undefined && value !== null;
    if (entry.varies || isValueOfSomeItems) {
      return [createMergedRecord({ ...recordProps, typename: getTypeName(field.type), isReadonly: !!field.readOnly })];
    }
    return [await createRecord({ ...recordProps, value, isReadonly: !!field.readOnly })];
  }

  // like the legacy property grid, every field of related instances is shown as an array with one item per related
  // instance; the related instances' category groups the arrays
  const { fields } = entry;
  const allRelatedKeys = entry.values.flatMap((itemInstances) => itemInstances.map(({ key }) => copyKey(key)));
  const instances = entry.values.find((itemInstances) => itemInstances.length > 0) ?? [];
  // all fields of the entry are reached over the same path, so they apply to the same items
  const areInstancesOfSomeItems = instances.length > 0 && contentItems.some((item) => !isFieldApplicable(fields[0], item));
  if (entry.varies || areInstancesOfSomeItems) {
    return fields.map((field) =>
      createMergedRecord({
        name: field.id,
        label: field.label,
        typename: `${getTypeName(field.type)}[]`,
        field,
        instanceKeys: allRelatedKeys,
        isReadonly: true,
      }),
    );
  }
  const relatedKeys = instances.map((instance) => copyKey(instance.key));
  return Promise.all(
    fields.map(async (field) => {
      const items = await Promise.all(
        instances.map(async (instance, index) =>
          createRecord({
            name: `${field.id}[${index}]`,
            label: field.label,
            type: field.type,
            value: instance.getValue(field),
            isReadonly: !!field.readOnly,
            field,
            instanceKeys: [relatedKeys[index]],
          }),
        ),
      );
      return createContainerRecord({
        name: field.id,
        label: field.label,
        typename: `${getTypeName(field.type)}[]`,
        value: { valueFormat: PropertyValueFormat.Array, items, itemsTypeName: getTypeName(field.type) },
        isReadonly: true,
        row: { field, value: undefined, displayValue: "", instanceKeys: allRelatedKeys },
      });
    }),
  );
}

interface RecordProps {
  name: string;
  label: string;
  type: DeepReadonly<ValueDescriptor>;
  value: DeepReadonly<Value> | undefined;
  isReadonly: boolean;
  /** Field the row of the record is associated with. */
  field: ReadonlyField;
  instanceKeys: InstanceKey[];
}

function createMergedRecord(props: Omit<RecordProps, "value" | "type"> & { typename: string }): PropertyRecord {
  const { name, label, typename, isReadonly, field, instanceKeys } = props;
  const record = new PropertyRecord({ valueFormat: PropertyValueFormat.Primitive }, { name, displayLabel: label, typename });
  record.isMerged = true;
  record.isReadonly = isReadonly;
  return setPropertyRow(record, { field, value: undefined, displayValue: "", instanceKeys });
}

async function createRecord(props: RecordProps): Promise<PropertyRecord> {
  const { name, label, type, value, isReadonly, field, instanceKeys } = props;
  if ((type.kind === "struct" || type.kind === "array") && (value === undefined || value === null)) {
    // like the legacy property grid, empty structs and arrays are shown as empty values
    const record = new PropertyRecord({ valueFormat: PropertyValueFormat.Primitive }, { name, displayLabel: label, typename: getTypeName(type) });
    record.isReadonly = isReadonly;
    return setPropertyRow(record, { field, value: undefined, displayValue: "", instanceKeys });
  }
  switch (type.kind) {
    case "struct": {
      const struct = value as DeepReadonly<Record<string, Value>> | undefined;
      const members = await Promise.all(
        type.members.map(async (member) => {
          const memberRecord = await createRecord({
            ...props,
            name: `${name}.${member.name}`,
            label: member.label,
            type: member.type,
            value: struct?.[member.name],
          });
          return [member.name, memberRecord] as const;
        }),
      );
      return createContainerRecord({
        name,
        label,
        typename: getTypeName(type),
        value: { valueFormat: PropertyValueFormat.Struct, members: Object.fromEntries(members) },
        isReadonly,
        row: { field, value, displayValue: "", instanceKeys },
      });
    }
    case "array": {
      const elements = (value ?? []) as ReadonlyArray<DeepReadonly<Value>>;
      const items = await Promise.all(
        elements.map(async (element, index) => createRecord({ ...props, name: `${name}[${index}]`, type: type.elementType, value: element })),
      );
      return createContainerRecord({
        name,
        label,
        typename: getTypeName(type),
        value: { valueFormat: PropertyValueFormat.Array, items, itemsTypeName: getTypeName(type.elementType) },
        isReadonly,
        row: { field, value, displayValue: "", instanceKeys },
      });
    }
    case "navigation":
    case "primitive": {
      const displayValue = await formatValue({ type, value });
      // like the legacy property grid, values are formatted by renderers, so only navigation values, whose raw value
      // is an instance key, have a display value
      const record =
        type.kind === "navigation"
          ? new PropertyRecord(
              { valueFormat: PropertyValueFormat.Primitive, value: (value as DeepReadonly<{ key: InstanceKey }> | undefined)?.key, displayValue },
              createPrimitiveDescription({ name, label, type }),
            )
          : new PropertyRecord(
              { valueFormat: PropertyValueFormat.Primitive, value: value as Primitives.Value },
              createPrimitiveDescription({ name, label, type }),
            );
      if (displayValue) {
        record.description = displayValue;
      }
      record.isReadonly = isReadonly;
      return setPropertyRow(record, { field, value, displayValue, instanceKeys });
    }
  }
}

function createContainerRecord(props: { name: string; label: string; typename: string; value: PropertyValue; isReadonly: boolean; row: PropertyRow }) {
  const record = new PropertyRecord(props.value, { name: props.name, displayLabel: props.label, typename: props.typename });
  record.isReadonly = props.isReadonly;
  return setPropertyRow(record, props.row);
}

function createPrimitiveDescription(props: { name: string; label: string; type: DeepReadonly<ValueDescriptor> }): PropertyDescription {
  const { name, label, type } = props;
  const description: PropertyDescription = { name, displayLabel: label, typename: getTypeName(type) };
  if (type.kind === "primitive") {
    if (type.kindOfQuantity) {
      description.kindOfQuantityName = type.kindOfQuantity;
      if (type.type === "Double") {
        // values with units are formatted by the renderer, which knows the active unit system and formats
        description.typename = StandardTypeNames.Double;
        description.renderer = { name: KOQ_RENDERER_NAME };
      }
    }
    if (type.enumeration) {
      description.enum = {
        choices: type.enumeration.enumerators.map((enumerator) => ({ label: enumerator.label, value: enumerator.value })),
        isStrict: type.enumeration.isStrict,
      };
    }
  }
  return description;
}

/**
 * Names types the same way the legacy property grid does: primitives by their extended type name when set, structs by
 * their class name without the schema, and arrays by their element type name with a `[]` suffix.
 */
function getTypeName(type: DeepReadonly<ValueDescriptor>): string {
  switch (type.kind) {
    case "struct":
      return parseFullClassName(type.className).className;
    case "array":
      return `${getTypeName(type.elementType)}[]`;
    case "navigation":
      return StandardTypeNames.Navigation;
    case "primitive":
      if (type.enumeration) {
        return StandardTypeNames.Enum;
      }
      if (type.extendedType) {
        return type.extendedType;
      }
      switch (type.type) {
        case "Boolean":
          return StandardTypeNames.Boolean;
        case "DateTime":
          return StandardTypeNames.DateTime;
        case "Double":
          return StandardTypeNames.Double;
        case "Integer":
          return StandardTypeNames.Int;
        case "Long":
          return "long";
        case "Point2d":
          return StandardTypeNames.Point2d;
        case "Point3d":
          return StandardTypeNames.Point3d;
        case "Id":
        case "String":
          return StandardTypeNames.String;
      }
  }
}

function copyKey(key: DeepReadonly<InstanceKey>): InstanceKey {
  return { className: key.className, id: key.id };
}

function sortCategories(categories: PropertyCategory[]): PropertyCategory[] {
  return categories
    .map((category) => ({ ...category, childCategories: sortCategories(category.childCategories ?? []) }))
    .sort((lhs, rhs) => {
      // the content target's category goes first, like it does in the legacy property grid
      if (lhs.name === TARGET_CATEGORY_NAME || rhs.name === TARGET_CATEGORY_NAME) {
        return lhs.name === TARGET_CATEGORY_NAME ? -1 : 1;
      }
      return labelCollator.compare(lhs.label, rhs.label);
    });
}

/**
 * Creates property categories on demand, so that only categories with records (and their ancestors) end up in the
 * tree. The content target's category and top-level categories are roots. References to unknown categories fall back
 * to the content target's category.
 */
function createCategoryTree(definitions: ReadonlyContentDescriptor["categories"]) {
  const roots: PropertyCategory[] = [];
  const created = new Map<string, PropertyCategory>();
  function getOrCreate(props: { name: string; label: string; parent: DeepReadonly<CategoryDefinition["parent"]> }): PropertyCategory {
    let category = created.get(props.name);
    if (!category) {
      category = { name: props.name, label: props.label, expand: false, childCategories: [] };
      created.set(props.name, category);
      if (props.parent) {
        const parent = get(props.parent);
        (parent.childCategories ??= []).push(category);
      } else {
        roots.push(category);
      }
    }
    return category;
  }
  function get(reference: DeepReadonly<ReadonlyField["category"]>): PropertyCategory {
    const definition = reference.type === "category" ? definitions[reference.id] : undefined;
    return definition
      ? getOrCreate({ name: definition.id, label: definition.label, parent: definition.parent })
      : getOrCreate({ name: TARGET_CATEGORY_NAME, label: PropertyGridManager.translate("content.selected-items"), parent: undefined });
  }
  return { roots, get };
}

/** Formats a primitive or navigation value for display. Returns an empty string for empty values. */
async function formatValue(props: {
  type: DeepReadonly<PrimitiveValueDescriptor> | { kind: "navigation" };
  value: DeepReadonly<Value> | undefined;
}): Promise<string> {
  const { type, value } = props;
  if (value === undefined || value === null) {
    return "";
  }
  return type.kind === "navigation"
    ? formatConcatenatedValue({ value: (value as NavigationValue).label, valueFormatter })
    : formatPrimitiveValue({ type, value: value as PrimitiveValue });
}

async function formatPrimitiveValue({ type, value }: { type: DeepReadonly<PrimitiveValueDescriptor>; value: PrimitiveValue }): Promise<string> {
  if (type.enumeration) {
    const enumerator = type.enumeration.enumerators.find((candidate) => candidate.value === value);
    if (enumerator) {
      return enumerator.label;
    }
  }
  // values with units are formatted by the kind of quantity renderer, so kind of quantity isn't passed to the formatter
  return valueFormatter(TypedPrimitiveValue.create(value, type.type, undefined, type.extendedType));
}
