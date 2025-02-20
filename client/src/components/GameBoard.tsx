import React from "react";

import close from "../assets/images/close_icon.svg";
import ButtonCard from "./Button";
import TreeSvg from "./TreeSvg";
import LeafSvg from "./LeafSvg";
import BoardSvg from "./svg/BoardSvg";
import InnerBoardSvg from "./svg/InnerBoardSvg";

interface GameBoardProps {
  children: React.ReactNode;
  text?: string;
  button?: boolean;
  buttonText?: string; // New prop for dynamic button text
}

const GameBoard: React.FC<GameBoardProps> = ({
  children,
  button = true,
  buttonText = "START GAME", // Default text
}) => {
  return (
    <div className="w-full h-full flex justify-center items-center  m-auto">
      <div className=" flex items-center justify-center m-auto">
        <TreeSvg className="h-screen" />
        <div className="absolute top-[20px] min-w-[300px] w-[350px] h-auto flex items-center justify-center m-auto">
          <LeafSvg className="absolute top-[-20px] w-20 h-20 left-[-15px] z-10" />
          <img
            src={close}
            alt=""
            className="absolute top-[8px] w-7 h-7 right-10 z-10"
          />

          <div className="relative w-full">
            <BoardSvg className="w-full h-auto" />

            <div className="absolute top-[165px] left-1/2 w-[280px] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="relative w-full flex flex-col items-center justify-center">
                <InnerBoardSvg className="w-full h-full" />
                <div className="absolute top-[50%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex gap-2 flex-col justify-center items-center text-center">
                  {children}
                </div>
              </div>
              {button && (
                <ButtonCard
                  text={buttonText} // Use the prop to dynamically set text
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
