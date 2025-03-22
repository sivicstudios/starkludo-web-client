import React from "react";

import close from "../assets/images/close_icon.svg";
import ButtonCard from "./Button";
import TreeSvg from "./TreeSvg";
import LeafSvg from "./LeafSvg";
import BoardSvg from "./svg/BoardSvg";
import InnerBoardSvg from "./svg/InnerBoardSvg";
import { useNavigate } from "react-router-dom";

interface GameBoardProps {
  children: React.ReactNode;
  text?: string;
  button?: boolean;
  buttonText?: string; // New prop for dynamic button text
  onButtonClick?: () => Promise<void>;
  joiningGame?: boolean;
}

const GameBoard: React.FC<GameBoardProps> = ({
  children,
  button = true,
  buttonText = "START GAME", // Default text
  onButtonClick,
  joiningGame
}) => {
  const navigate = useNavigate();
  return (
    <div className="relative w-full h-screen flex justify-center items-center m-auto">
      {/* TreeSvg should cover the full screen */}
      <TreeSvg className="absolute w-full h-screen top-0 left-0" />

      {/* Centered Content */}
      <div className="relative z-10 flex flex-col items-center justify-center mb-20">
        <div className="relative min-w-[300px] w-[350px] h-auto flex items-center justify-center m-auto">
          {/* LeafSvg on top-left */}
          <LeafSvg className="absolute top-[-20px] w-20 h-20 left-[-15px] z-10" />

          {/* Close Button */}
          <img
            src={close}
            alt="close"
            onClick={() => navigate(-1)}
            className="absolute cursor-pointer top-[8px] w-7 h-7 right-10 z-10"
          />

          {/* Main Board Content */}
          <div className="relative w-full">
            <BoardSvg className="w-full h-auto" />

            <div className="absolute top-[165px] left-1/2 w-[280px] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="relative w-full flex flex-col items-center justify-center">
                <InnerBoardSvg className="w-full h-full" />

                {/* Children content (Centered) */}
                <div className="absolute top-[50%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex gap-2 flex-col justify-center items-center text-center">
                  {children}
                </div>
              </div>

              {/* Button */}
              {button && (
                <ButtonCard
                  onClick={() => {
                    onButtonClick ? onButtonClick() : {};
                  }}
                  disabled={joiningGame}
                  text={buttonText}
                  className="absolute top-[30px] right-[10px] left-[0px] w-[90px]"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameBoard;
