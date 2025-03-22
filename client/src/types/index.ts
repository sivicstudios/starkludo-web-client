import { GAME_MODE_CAIRO_ENUM, PLAYER_COLOR_CAIRO_ENUM } from "../utils/constants";

export type GameModeType =
  (typeof GAME_MODE_CAIRO_ENUM)[keyof typeof GAME_MODE_CAIRO_ENUM];
export type PlayerColorType =
  (typeof PLAYER_COLOR_CAIRO_ENUM)[keyof typeof PLAYER_COLOR_CAIRO_ENUM];

  