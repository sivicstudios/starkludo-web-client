import React from "react";
import BrownBoard from "../components/BrownBoard";
import NumberBadge from "./NumberBadge";
import two from "../assets/images/circle_one.svg";
import three from "../assets/images/circle_two.svg";
import four from "../assets/images/circle_three.svg";
import next from "../assets/images/arrow_icon.svg";
import CreateGameBoard from "./CreateGameBoard";
import { useNavigate } from "react-router-dom";

interface CreateGameProps {
  text?: string;
  player1?: number;
  player2?: number;
  player3?: number;
  onClick?: () => void;
  showNumberBadges?: boolean;
}

const CreateGame: React.FC<CreateGameProps> = () => {
  const navigate = useNavigate();
  return (
    <CreateGameBoard>
      <div className=" w-full h-screen m-auto flex flex-col justify-center items-center">
        <p className="text-[#854d15] mb-4 text-[16px] text-center whitespace-nowrap font-bold">
          NUMBER OF PLAYERS
        </p>
        <div className="flex space-x-1 justify-center pb-8 mb-6 items-center">
          <NumberBadge image={two} number={2} />
          <NumberBadge image={three} number={3} />
          <NumberBadge image={four} number={4} />
        </div>
        <div className="pb-14">
          <BrownBoard text="ZKHOUICAV" />
        </div>
        <img src={next} alt="" className="" onClick={() => navigate("/next")} />
      </div>
    </CreateGameBoard>
  );
};

export default CreateGame;
