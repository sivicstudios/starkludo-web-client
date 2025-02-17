import React from "react";
import Board from "./Board";
import GameRules from "./GameRules";

const HelpScreen = () => {
  return (
    <Board>
      <h1 className="text-[#854D15] text-[18px] font-bold ">HELP</h1>
      <h2 className="text-[#854D15] text-[18px] font-medium ">
        Get Guides, Tips, And Tricks Needed For A Successful Game
        <GameRules />
      </h2>
    </Board>
  );
};

export default HelpScreen;
