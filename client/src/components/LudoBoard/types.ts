export type PlayerColor = "red" | "blue" | "green" | "yellow";

type Cell = { cellName: string; cellInfo: string };

export type Position = {
  x: number;
  y: number;
  cell?: Cell;
};

export type CurrentPosition = {
  id: string; // e.g. "r1", "b2", etc.
  position?: Position;
  color: PlayerColor;
  childId?: string;
  parentId?: string;
  type: "home" | "abroad";
};

export type BoardState = {
  pieces: CurrentPosition[];
};
