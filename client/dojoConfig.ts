import { createDojoConfig } from "@dojoengine/core";

import manifestSepolia from "./manifests/manifest_sepolia.json";
import { CONFIG } from "./src/config";
import { ENV_OPTIONS } from "./src/utils/constants";

export const dojoConfig = createDojoConfig({
  manifest:
    CONFIG.ENV == ENV_OPTIONS.MAINNET
      ? ""
      : CONFIG.ENV == ENV_OPTIONS.SEPOLIA
      ? manifestSepolia
      : "",
  toriiUrl: CONFIG.TORII_URL,
  rpcUrl: CONFIG.RPC_URL,
});
