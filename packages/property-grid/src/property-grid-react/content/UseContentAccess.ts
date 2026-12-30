/*---------------------------------------------------------------------------------------------
 * Copyright (c) Bentley Systems, Incorporated. All rights reserved.
 * See LICENSE.md in the project root for license terms and full copyright notice.
 *--------------------------------------------------------------------------------------------*/

import { useEffect, useMemo, useState } from "react";
import { BeEvent } from "@itwin/core-bentley";
import { createECSchemaProvider, createECSqlQueryExecutor, createIModelKey, registerTxnListeners } from "@itwin/presentation-core-interop";

import type { IModelConnection } from "@itwin/core-frontend";
import type { ECSchemaProvider, ECSqlQueryExecutor } from "@itwin/presentation-shared";

/**
 * Everything needed to load content of an iModel.
 * @internal
 */
export interface ContentAccess {
  imodelAccess: ECSqlQueryExecutor & ECSchemaProvider & { imodelKey: string };
  /** Raised when iModel data changes. */
  imodelChanged: BeEvent<() => void>;
}

/**
 * Creates content access for the given iModel connection.
 * @internal
 */
export function useContentAccess(imodel: IModelConnection): ContentAccess {
  const imodelAccess = useMemo(
    () => ({ ...createECSqlQueryExecutor(imodel), ...createECSchemaProvider(imodel), imodelKey: createIModelKey(imodel) }),
    [imodel],
  );

  const [imodelChanged] = useState(() => new BeEvent<() => void>());
  useEffect(() => {
    if (!imodel.isBriefcaseConnection()) {
      return undefined;
    }
    return registerTxnListeners(imodel.txns, () => imodelChanged.raiseEvent());
  }, [imodel, imodelChanged]);

  return useMemo(() => ({ imodelAccess, imodelChanged }), [imodelAccess, imodelChanged]);
}
