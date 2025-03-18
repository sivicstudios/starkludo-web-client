import React, { useState } from "react";
import BrownBoard from "../components/BrownBoard";
import NumberBadge from "./NumberBadge";
import two from "../assets/images/circle_one.svg";
import three from "../assets/images/circle_two.svg";
import four from "../assets/images/circle_three.svg";
import next from "../assets/images/arrow_icon.svg";
import blue from "../assets/images/blue-piece.svg";
import yellow from "../assets/images/yellow-piece.svg";
import red from "../assets/images/red-piece.svg";
import green from "../assets/images/green-piece.svg";
import CreateGameBoard from "./CreateGameBoard";
import { useNavigate } from "react-router-dom";
import { useGameState } from "../context/game-context";
import Piece from "./Piece";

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
  const [isProceed, setIsProceed] = useState(false);
  const { setGameOptions, options } = useGameState();
  return (
    <CreateGameBoard>
      <div className=" w-full h-screen m-auto flex flex-col justify-center items-center">
        <p className="text-[#854d15] text-[16px] text-center whitespace-nowrap font-bold">
          {isProceed ? <>COPY INVITE CODE!</> : <><br />SELECT PIECE & <br />NUMBER OF PLAYER</>}
        </p>
        <div style={{ display: !isProceed ? "none" : "flex" }} className="w-full flex-col gap-2 item-center flex justify-center">
          <BrownBoard text="zKhsoUicav" />
          <img src={next} alt="" className="w-[80px] cursor-pointer mx-auto scale-x-[-1]" onClick={() => setIsProceed(false)} />
        </div>
        <div style={{ display: isProceed ? "none" : "flex" }} className="flex cursor-pointer space-x-1 justify-center pb-8 mb-6 items-center">
          <div onClick={() => {
            setGameOptions({ playersLength: 2 })
          }} className={`p ${options.playersLength == 2 ? 'border border-solid border-brown-600 rounded' : ''}`} >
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
        <div style={{ display: isProceed ? "none" : "flex" }} className="mx-20 flex justify-center mb-6 cursor-pointer items-center">
          <div onClick={() => {
            setGameOptions({ playerColor: "blue" })
          }} className={`p ${options.playerColor == "blue" ? 'border border-solid border-brown-600 rounded' : ''}`} >
            <Piece image={blue} className="w-[35px] h-[35px]" />
          </div>
          <div onClick={() => {
            setGameOptions({ playerColor: "red" })
          }} className={`p ${options.playerColor == "red" ? 'border border-solid border-brown-600 rounded' : ''}`} >
            <Piece image={red} className="w-[35px] h-[35px]" />
          </div>
          <div onClick={() => {
            setGameOptions({ playerColor: "yellow" })
          }} className={`p ${options.playerColor == "yellow" ? 'border border-solid border-brown-600 rounded' : ''}`} >
            <Piece image={yellow} className="w-[35px] h-[35px]" />
          </div>
          <div onClick={() => {
            setGameOptions({ playerColor: "green" })
          }} className={`p ${options.playerColor == "green" ? 'border border-solid border-brown-600 rounded' : ''}`} >
            <Piece image={green} className="w-[35px] h-[35px]" />
          </div>
        </div>
        <button style={{ display: isProceed ? "none" : "flex" }} onClick={() => setIsProceed(true)} className="transition-all duration-300 ease-in-out transform hover:scale-105 hover:brightness-110 text-[#854d15] text-[16px] text-center whitespace-nowrap font-bold underline">
          Proceed
        </button>

      </div>
    </CreateGameBoard>
  );
};

export default CreateGame;
