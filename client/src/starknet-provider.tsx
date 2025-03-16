import { sepolia, mainnet, Chain } from "@starknet-react/chains";
import { constants } from "starknet";
import {
  Connector,
  StarknetConfig,
  jsonRpcProvider,
  starkscan,
} from "@starknet-react/core";
import ControllerConnector from "@cartridge/connector/controller";
import { dojoConfig } from "../dojoConfig";
import {
  predeployedAccounts,
  type PredeployedAccountsConnector,
} from "@dojoengine/predeployed-connector";
import { ENV_OPTIONS } from "./utils/constants";
import { CONFIG } from "./config";

console.log("i")

// Initialize the connector
const connector = new ControllerConnector({
  policies: CONFIG.POLICIES,
  chains: [
    {
      rpcUrl:
        CONFIG.ENV == ENV_OPTIONS.SEPOLIA
          ? CONFIG.RPC_SEPOLIA_URL
          : CONFIG.RPC_MAINNET_URL,
    },
  ],
  defaultChainId:
    CONFIG.ENV == ENV_OPTIONS.SEPOLIA
      ? constants.StarknetChainId.SN_SEPOLIA
      : constants.StarknetChainId.SN_MAIN,

  slot: "starudo",
  preset: "starludo",
  propagateSessionErrors: true,
});

// Configure RPC provider
const provider = jsonRpcProvider({
  rpc: (chain: Chain) => {
    switch (chain) {
      case mainnet:
        return { nodeUrl: CONFIG.RPC_MAINNET_URL };
      case sepolia:
      default:
        return { nodeUrl: CONFIG.RPC_SEPOLIA_URL };
    }
  },
});

let pa: PredeployedAccountsConnector[] = [];
predeployedAccounts({
  rpc: dojoConfig.rpcUrl as string,
  id: "katana",
  name: "Katana",
}).then((p) => (pa = p));

export function StarknetProvider({ children }: { children: React.ReactNode }) {
  const localProvider = jsonRpcProvider({
    rpc: () => ({ nodeUrl: dojoConfig.rpcUrl as string }),
  });

  return (
    <StarknetConfig
      autoConnect
      chains={[mainnet, sepolia]}
      provider={CONFIG.ENV == ENV_OPTIONS.LOCAL ? localProvider : provider}
      connectors={
        CONFIG.ENV == ENV_OPTIONS.LOCAL
          ? (pa as unknown as Connector[])
          : [connector]
      }
      explorer={starkscan}
    >
      {children}
    </StarknetConfig>
  );
}
