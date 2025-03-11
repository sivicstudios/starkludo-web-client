import type { CurrentPosition, PlayerColor } from "./types.ts";

// Define the home positions for each color
export const HOME_POSITIONS: CurrentPosition[] = [
  // Red home positions
  {
    id: "r1", position: { x: 1.7, y: 7.356 }, color: "red",
    type: "home"
  },
  {
    id: "r2", position: { x: 2.64, y: 7.356 }, color: "red",
    type: "home"
  },
  {
    id: "r3", position: { x: 1.7, y: 8.28 }, color: "red",
    type: "home"
  },
  {
    id: "r4", position: { x: 2.64, y: 8.28 }, color: "red",
    type: "home"
  },

  // Blue home positions
  {
    id: "b1", position: { x: 7.356, y: 1.7 }, color: "blue",
    type: "home"
  },
  {
    id: "b2", position: { x: 8.29, y: 1.7 }, color: "blue",
    type: "home"
  },
  {
    id: "b3", position: { x: 7.356, y: 2.64 }, color: "blue",
    type: "home"
  },
  {
    id: "b4", position: { x: 8.29, y: 2.64 }, color: "blue",
    type: "home"
  },

  // Green home positions
  {
    id: "g1", position: { x: 1.7, y: 1.7 }, color: "green",
    type: "home"
  },
  {
    id: "g2", position: { x: 2.64, y: 1.7 }, color: "green",
    type: "home"
  },
  {
    id: "g3", position: { x: 1.7, y: 2.64 }, color: "green",
    type: "home"
  },
  {
    id: "g4", position: { x: 2.64, y: 2.64 }, color: "green",
    type: "home"
  },

  // Yellow home positions
  {
    id: "y1", position: { x: 7.356, y: 7.356 }, color: "yellow",
    type: "home"
  },
  {
    id: "y2", position: { x: 8.29, y: 7.356 }, color: "yellow",
    type: "home"
  },
  {
    id: "y3", position: { x: 7.356, y: 8.29 }, color: "yellow",
    type: "home"
  },
  {
    id: "y4", position: { x: 8.29, y: 8.29 }, color: "yellow",
    type: "home"
  },
];

export const MOCK_POSITIONS: CurrentPosition[] = [
  // Red home positions
  {
    id: "r1",
    childId: "r1",
    parentId: "20",
    color: "red",
    type: "abroad",
  },
  {
    id: "r2",
    childId: "r2",
    parentId: "20",
    color: "red",
    type: "abroad",
  },
  {
    id: "r3",
    childId: "r3",
    parentId: "20",
    color: "red",
    type: "abroad",
  },
  {
    id: "r4",
    childId: "r4",
    parentId: "20",
    color: "red",
    type: "abroad",
  },

  // Blue home positions
  {
    id: "b1",
    position: { x: 7.356, y: 1.7 },
    color: "blue",
    type: "home",
  },
  {
    id: "b2",
    position: { x: 8.29, y: 1.7 },
    color: "blue",
    type: "home",
  },
  {
    id: "b3",
    position: { x: 7.356, y: 2.64 },
    color: "blue",
    type: "home",
  },
  {
    id: "b4",
    position: { x: 8.29, y: 2.64 },
    color: "blue",
    type: "home",
  },

  // Green home positions
  {
    id: "g1",
    position: { x: 1.7, y: 1.7 },
    color: "green",
    type: "home",
  },
  {
    id: "g2",
    position: { x: 2.64, y: 1.7 },
    color: "green",
    type: "home",
  },
  {
    id: "g3",
    position: { x: 1.7, y: 2.64 },
    color: "green",
    type: "home",
  },
  {
    id: "g4",
    position: { x: 2.64, y: 2.64 },
    color: "green",
    type: "home",
  },

  // Yellow home positions
  {
    id: "y1",
    position: { x: 7.356, y: 7.356 },
    color: "yellow",
    type: "home",
  },
  {
    id: "y2",
    position: { x: 8.29, y: 7.356 },
    color: "yellow",
    type: "home",
  },
  {
    id: "y3",
    position: { x: 7.356, y: 8.29 },
    color: "yellow",
    type: "home",
  },
  {
    id: "y4",
    position: { x: 8.29, y: 8.29 },
    color: "yellow",
    type: "home",
  },
];

export const safeSpot = {
  red: [
    { start: 20, end: 1 },
    { start: 44, end: 22 },
    { start: "R1", end: "R5" },
  ],
  blue: [
    { start: 42, end: 1 },
    { start: 44, end: 44 },
    { start: "B1", end: "B5" },
  ],
  green: [
    { start: 9, end: 1 },
    { start: 44, end: 11 },
    { start: "G1", end: "G5" },
  ],
  yellow: [
    { start: 31, end: 1 },
    { start: 44, end: 33 },
    { start: "Y1", end: "Y5" },
  ],
};

export const COLORS: Record<PlayerColor, string> = {
  red: "bg-red-600",
  blue: "bg-blue-600",
  green: "bg-green-600",
  yellow: "bg-yellow-500",
};
