import React from "react";
import innerBoard from "../assets/images/innerBoard.svg";
import board from "../assets/images/Board.svg";
import wood from "../assets/images/tree.svg";
import BrownBoard from "../components/BrownBoard";
import NumberBadge from "./NumberBadge";
import two from "../assets/images/circle_one.svg";
import three from "../assets/images/circle_two.svg";
import four from "../assets/images/circle_three.svg";
import next from "../assets/images/arrow_icon.svg";
import ButtonCard from "./Button2";
import leaf from "../assets/images/leaf.svg";
import close from "../assets/images/close_icon.svg";

interface ButtonCardProps {
  text?: string;
  player1?: number;
  player2?: number;
  player3?: number;
  onClick?: () => void;
  showNumberBadges?: boolean;
}

const CreateGame: React.FC<ButtonCardProps> = ({
  text = "NUMBER OF PLAYERS",
  showNumberBadges = true,
}) => {
  return (
    <div className="w-full h-full flex justify-center items-center max-w-[622px] m-auto">
      <div className="relative flex items-center justify-center m-auto">
        <img src={wood} alt="" className="h-[700px]" />
        <div className="absolute top-[50px] min-w-[300px] w-[350px] h-auto flex items-center justify-center m-auto">
          <img
            src={leaf}
            alt=""
            className="absolute top-[-20px] w-20 h-20 left-[-15px] z-10 "
          />
          <img
            src={close}
            alt=""
            className="absolute top-[8px] w-7 h-7 right-10 z-10 "
          />

          <div className="relative w-full mb-[300px]">
            <img src={board} alt="light background" className="w-full h-auto" />

            <div className="absolute top-[260px] left-1/2 w-[280px] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              {/* Inner Board as a Container */}
              <div className="relative w-full flex flex-col items-center justify-center">
                <img
                  src={innerBoard}
                  alt="wooden bg"
                  className="w-full h-full"
                />

                <div className="absolute top-[40%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex gap-2 flex-col justify-center items-center text-center">
                  <p className="text-[#854d15] mb-4 text-[16px] whitespace-nowrap font-bold">
                    {text}
                  </p>

                  {showNumberBadges && (
                    <div className="flex space-x-1 justify-center pb-8 mb-6 items-center">
                      <NumberBadge image={two} number={2} />
                      <NumberBadge image={three} number={3} />
                      <NumberBadge image={four} number={4} />
                    </div>
                  )}

                  <div className="pb-10">
                    <BrownBoard text="ZKHOUICAV" />
                  </div>
                  <img src={next} alt="" className="m-auto " />
                </div>
                <ButtonCard
                  text="START GAME"
                  className="absolute top-[30px] right-[10px] left-[0px] w-[90px] "
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateGame;
