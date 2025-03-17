import { LOCAL_KATANA, LOCAL_TORII } from "@dojoengine/core";
// @ts-ignore
import { SessionPolicies } from "@cartridge/controller";
import { ENV_OPTIONS } from "../utils/constants";

const ENV: ENV_OPTIONS = import.meta.env.VITE_ENVIRONMENT;

// Local host
const LOCAL_URL = import.meta.env.VITE_LOCAL_URL;
const SEPOLIA_URL = import.meta.env.VITE_SEPOLIA_URL;
// Live deployment site
const LIVE_URL = import.meta.env.VITE_LIVE_URL;

const TORII_SEPOLIA_URL = import.meta.env.VITE_TORII_SEPOLIA_URL;
const TORII_MAINNET_URL = import.meta.env.VITE_TORII_MAINNET_URL;

const RPC_SEPOLIA_URL = import.meta.env.VITE_RPC_SEPOLIA_URL;
const RPC_MAINNET_URL = import.meta.env.VITE_RPC_MAINNET_URL;

const STARLUDO_SEPOLIA_WORLD_ADDRESS = import.meta.env
  .VITE_STARLUDO_SEPOLIA_WORLD_ADDRESS;
const STARLUDO_MAINNET_WORLD_ADDRESS = import.meta.env
  .VITE_STARLUDO_MAINNET_WORLD_ADDRESS;

const STARLUDO_SEPOLIA_POLICIES_ADDRESS = import.meta.env
  .VITE_STARLUDO_SEPOLIA_POLICIES_ADDRESS;
const STARLUDO_MAINNET_POLICIES_ADDRESS = import.meta.env
  .VITE_STARLUDO_MAINNET_POLICIES_ADDRESS;

// Decide TORII URL. Defaults to LOCAL_TORII
const TORII_URL =
  ENV == ENV_OPTIONS.MAINNET
    ? TORII_MAINNET_URL
    : ENV == ENV_OPTIONS.SEPOLIA
    ? TORII_SEPOLIA_URL
    : LOCAL_TORII;

// Decide RPC URL. Defaults to LOCAL_KATANA
const RPC_URL =
  ENV == ENV_OPTIONS.MAINNET
    ? RPC_MAINNET_URL
    : ENV == ENV_OPTIONS.SEPOLIA
    ? RPC_SEPOLIA_URL
    : LOCAL_KATANA;

const STARLUDO_WORLD_ADDRESS =
  ENV == ENV_OPTIONS.MAINNET
    ? STARLUDO_MAINNET_WORLD_ADDRESS
    : ENV == ENV_OPTIONS.SEPOLIA
    ? STARLUDO_SEPOLIA_WORLD_ADDRESS
    : null;

const STARLUDO_POLICIES_ADDRESS =
  ENV == ENV_OPTIONS.MAINNET
    ? STARLUDO_MAINNET_POLICIES_ADDRESS
    : ENV == ENV_OPTIONS.SEPOLIA
    ? STARLUDO_SEPOLIA_POLICIES_ADDRESS
    : null;

const APP_URL =
  ENV == ENV_OPTIONS.MAINNET
    ? LIVE_URL
    : ENV == ENV_OPTIONS.SEPOLIA
    ? SEPOLIA_URL
    : LOCAL_URL;

const POLICIES: SessionPolicies = {
  contracts: {
    [STARLUDO_POLICIES_ADDRESS]: {
      methods: [
        {
          name: "create_new_game",
          entrypoint: "create_new_game",
          description: "Create a new game",
        },
        {
          name: "join",
          entrypoint: "join",
          description: "Join existing game",
        },
        {
          name: "move",
          entrypoint: "move",
          description: "Move game piece",
        },
        {
          name: "roll",
          entrypoint: "roll",
          description: "Roll dice",
        }
      ],
    },
  },
};

export const CONFIG = {
  ENV,
  APP_URL,
  GRAPHQL_ENDPOINT: `${TORII_URL}/graphql`,
  TORII_URL,
  RPC_URL, // Recommended. Decides which RPC URL based on environment
  RPC_MAINNET_URL,
  RPC_SEPOLIA_URL,
  POLICIES,
};
