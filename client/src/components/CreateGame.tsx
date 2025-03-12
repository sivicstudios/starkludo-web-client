import React from "react";
import BrownBoard from "../components/BrownBoard";
import NumberBadge from "./NumberBadge";
import two from "../assets/images/circle_one.svg";
import three from "../assets/images/circle_two.svg";
import four from "../assets/images/circle_three.svg";
import next from "../assets/images/arrow_icon.svg";
import CreateGameBoard from "./CreateGameBoard";
import { useNavigate } from "react-router-dom";
import { useGameState } from "../context/game-context";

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
  const { setGameOptions, options } = useGameState();
  return (
    <CreateGameBoard>
      <div className=" w-full h-screen m-auto flex flex-col justify-center items-center">
        <p className="text-[#854d15] mb-4 text-[16px] text-center whitespace-nowrap font-bold">
          NUMBER OF PLAYERS
        </p>
        <div className="flex cursor-pointer space-x-1 justify-center pb-8 mb-6 items-center">
          <div onClick={() => {
            setGameOptions({playersLength: 2})
          }} className={`p ${options.playersLength == 2 ? 'border border-solid border-brown-600 rounded':''}`} >
          <NumberBadge image={two} number={2} />
          </div>
          <div onClick={() => {
            setGameOptions({ playersLength: 3 })
          }} className={`p ${options.playersLength == 3 ? 'border border-solid border-brown-600 rounded' : ''}`}>
          <NumberBadge image={three} number={3} />
          </div>
          <div onClick={() => {
            setGameOptions({ playersLength: 4 })
          }} className={`p ${options.playersLength == 4 ? 'border border-solid border-brown-600 rounded' : ''}`}>
          <NumberBadge image={four} number={4} />
          </div>
        </div>
        <div className="w-full">
          <BrownBoard text="zKhsoUicav" />
        </div>
        <img src={next} alt="" className="" onClick={() => navigate("/next")} />
      </div>
    </CreateGameBoard>
  );
};

export default CreateGame;
