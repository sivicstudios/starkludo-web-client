import React from "react";
import TreeSvg from "./TreeSvg";
import BoardSvg from "./svg/BoardSvg";
import InnerBoardSvg from "./svg/InnerBoardSvg";
import LeafSvg from "./LeafSvg";
import close from "../assets/images/close_icon.svg";
import { useNavigate } from "react-router-dom";

interface BoardProps {
  className?: string;
  boardClassName?: string;
  innerBoardClassName?: string;
  children?: React.ReactNode;
}

const Board: React.FC<BoardProps> = ({
  className,
  boardClassName,
  innerBoardClassName,
  children,
}) => {
  const navigate = useNavigate();
  return (
    <div
      className={`relative flex justify-center items-center w-screen h-screen p-4 ${className}`}
    >
      <div className="relative w-full  flex flex-col items-center">
        {/* Bottom Image */}
        <TreeSvg className="w-full h-screen" />

        {/* Middle Image (Board) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <LeafSvg className="absolute top-[-8%] w-20 h-20 left-[40%] z-0" />

          {/* <img
            src={close}
            alt=""
            onClick={() => navigate(-1)}
            className="absolute top-[8px] cursor-pointer w-7 h-7 right-20 z-[999]"
          /> */}
          <BoardSvg
            className={`max-w-[850px] max-h-[1000px] h-auto z-10 ${boardClassName}`}
          />
        </div>

        {/* Top Image (Inner Board) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <InnerBoardSvg
            className={`w-[900px] max-w-[700px] max-h-[600px] h-auto ${innerBoardClassName}`}
          />

          {/* Text Container (Centered on the inner board) */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full p-4 text-white text-center">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Board;
