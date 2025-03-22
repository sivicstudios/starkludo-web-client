import React, { createContext, useContext, useEffect, useState } from "react";

// Option type
export type OptionsProps = {
  gameIsOngoing: boolean;
  playersLength: number;
  playerColor: "red" | "yellow" | "blue" | "green"
  diceFace: number;
  playerChance: number;
  multiplayer: boolean;
  hasThrownDice: boolean;
  winners: number[];
  selectedColor: string[];
  gameId: string | null,
  playerUsername: string | null
};

// Game State Type
interface GameState {
  [key: string]: any;
}

// Context Type
interface GameContextType {
  gameState: GameState;
  setGameData: (game: GameState) => void;
  options: OptionsProps;
  setGameOptions: (newOptions: Partial<OptionsProps>) => void;
}

// Create Context
const GameContext = createContext<GameContextType | undefined>(undefined);

// Game Provider
export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [gameState, setGameState] = useState<GameState>({});
  const defaultColors = ["blue", "yellow", "red", "green"];
  const [options, setOptions] = useState<OptionsProps>({
    gameIsOngoing: false,
    playersLength: 2,
    diceFace: 0,
    multiplayer: false,
    playerColor:"blue",
    playerChance: 0,
    hasThrownDice: false,
    winners: [],
    selectedColor: defaultColors,
    gameId: null,
    playerUsername: null,
  });

  // Update game data
  const setGameData = (game: GameState) => {
    setGameState((prev) => ({ ...prev, ...game }));
  };

  // Update game options
  const setGameOptions = (newOptions: Partial<OptionsProps>) => {
    setOptions((prev) => ({ ...prev, ...newOptions }));
  };

  return (
    <GameContext.Provider value={{ gameState, setGameData, options, setGameOptions }}>
      {children}
    </GameContext.Provider>
  );
};

// Custom Hook to use Game Context
export const useGameState = (): GameContextType => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGameState must be used within a GameProvider");
  }
  return context;
};
