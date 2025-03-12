import React from "react";

import GameBoard from "./GameBoard";
import BrownBoard from "./BrownBoard";

interface ButtonCardProps {
  text?: string;
  player1?: number;
  player2?: number;
  player3?: number;
  onChange?: (e: string) => void;
  onClick?: () => void;
  showNumberBadges?: boolean;
}

const JoinInvite: React.FC<ButtonCardProps> = ({ onChange }) => {
  return (
    <GameBoard buttonText="JOIN">
      <div className="absolute top-[40%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex gap-2 flex-col justify-center items-center text-center">
        <p className="text-[#854d15] mb-[30px] text-[16px] whitespace-nowrap font-bold">
          JOIN GAME
        </p>

        <div className="relative pb-10 h-full w-full flex justify-center items-center">
          <BrownBoard text={""}></BrownBoard>
          <input
            className="absolute  w-[170px] text-[#EAD3B380] placeholder-[#ead3b3] m-auto pl-5 bg-[#854515] outline-none border-none h-[35px]"
            placeholder="Input room code"
            onChange={(e) => {
              onChange && onChange(e.target.value);
            }}
          ></input>
        </div>
      </div>
    </GameBoard>
  );
};

export default JoinInvite;
