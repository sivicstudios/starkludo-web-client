import React from "react";
import NumberBadge from "./NumberBadge";
import two from "../assets/images/circle_one.svg";
import three from "../assets/images/circle_two.svg";
import four from "../assets/images/circle_three.svg";
import blue from "../assets/images/blue-piece.svg";
import yellow from "../assets/images/yellow-piece.svg";
import red from "../assets/images/red-piece.svg";
import green from "../assets/images/green-piece.svg";
import CreateGameBoard from "./CreateGameBoard";
import Piece from "./Piece";

interface CreateGameProps {
  text?: string;
  player1?: number;
  player2?: number;
  player3?: number;
  onClick?: () => void;
  showNumberBadges?: boolean;
}

const Next: React.FC<CreateGameProps> = () => {
  return (
    <CreateGameBoard>
      <div className=" w-full h-screen m-auto flex flex-col justify-center items-center">
        <p className="text-[#854d15] mb-4 mt-10 text-[16px] text-center whitespace-nowrap font-bold">
          NUMBER OF PLAYERS
        </p>
        <div className="flex space-x-1 justify-center  mb-6 items-center">
          <NumberBadge image={two} number={2} />
          <NumberBadge image={three} number={3} />
          <NumberBadge image={four} number={4} />
        </div>
        <p className="text-[#854d15] mb-4 text-[16px] text-center whitespace-nowrap font-bold">
          SELECT PIECE
        </p>
        <div className="pb-14 mx-20 flex justify-center mb-6 items-center">
          <Piece image={blue} className="w-[35px] h-[35px]" />
          <Piece image={yellow} className="w-[35px] h-[35px]" />
          <Piece image={red} className="w-[35px] h-[35px]" />
          <Piece image={green} className="w-[35px] h-[35px]" />
        </div>
      </div>
    </CreateGameBoard>
  );
};

export default Next;
