import { CairoCustomEnum } from "starknet";

export enum ENV_OPTIONS {
  MAINNET = "mainnet",
  SEPOLIA = "sepolia",
  RELEASE = "release",
  LOCAL = "local",
}

export enum PLAYER_COLOR {
  RED = "red",
  GREEN = "green",
  BLUE = "blue",
  YELLOW = "yellow",
}

export const PLAYER_COLOR_CAIRO_ENUM = {
  RED: new CairoCustomEnum({ Red: "()" }),
  BLUE: new CairoCustomEnum({ Blue: "()" }),
  GREEN: new CairoCustomEnum({ Green: "()" }),
  YELLOW: new CairoCustomEnum({ Yellow: "()" }),
} as const;

export enum GAME_MODE {
  SINGLE_PLAYER = "single_player",
  MULTI_PLAYER = "multi_player",
}

export const GAME_MODE_CAIRO_ENUM = {
  SINGLE_PLAYER: new CairoCustomEnum({ SinglePlayer: "()" }),
  MULTI_PLAYER: new CairoCustomEnum({ MultiPlayer: "()" }),
} as const;
