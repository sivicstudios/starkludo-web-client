import React from "react";
import horizontalLine from "../assets/images/horizontalLine.svg";

const GameRules: React.FC = () => {
  return (
    <div className="flex gap-3 flex-col">
      <img src={horizontalLine} alt="" className="w-[500px] m-auto py-3" />
      <div className="flex  gap-5 px-12">
        <div className="text-[15px]">Rule 1:</div>
        <div className="flex flex-1 text-left text-[12px]">
          The game starts with each player choosing a set of four pieces
          (usually colored red, blue, green, and yellow) and placing them on the
          starting square.
        </div>
      </div>
      <div className="flex justify-center items-center gap-4 px-12">
        <div className="text-[15px]">Rule 2:</div>
        <div className="flex flex-1 text-left text-[12px]">
          The objective of the game is to move all four pieces around the board
          and return them to the starting square before your opponents.
        </div>
      </div>
      <div className="flex justify-center items-center gap-4 px-12">
        <div className="text-[15px]">Rule 3:</div>
        <div className="flex flex-1 text-left text-[12px]">
          On each turn, players roll two dice to determine how many spaces they
          can move their pieces.
        </div>
      </div>
      <div className="flex justify-center items-center gap-4 px-12">
        <div className="text-[15px]">Rule 4:</div>
        <div className="flex flex-1 text-left text-[12px]">
          The number on each die represents how many spaces a piece can move.
          For example, if a player rolls a 3 and a 6, they can move one piece 3
          spaces and another piece 6 spaces.
        </div>
      </div>
      <div className="flex justify-center items-center gap-4 px-12">
        <div className="text-[15px]">Rule 5:</div>
        <div className="flex flex-1 text-left text-[12px]">
          Pieces can only move forward, never backward.
        </div>
      </div>
      <div className="flex justify-center items-center gap-4 px-12">
        <div className="text-[15px]">Rule 6:</div>
        <div className="flex flex-1 text-left text-[12px]">
          If a piece lands on a square occupied by an opponent’s piece, it can
          “knock off” that
        </div>
      </div>
    </div>
  );
};

export default GameRules;
