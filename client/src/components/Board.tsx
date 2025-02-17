import React from "react";
import tree from "../assets/images/tree.svg";
import board from "../assets/images/bigBoard.png";
import innerBoard from "../assets/images/bigInnerBoard.png";

interface BoardProps {
  className?: string;
  children?: React.ReactNode;
}

const Board: React.FC<BoardProps> = ({ className, children }) => {
  return (
    <div
      className={`relative flex justify-center items-center w-screen h-screen p-4 ${className}`}
    >
      <div className="relative w-full flex flex-col items-center">
        {/* Bottom Image */}
        <img src={tree} alt="Bottom" className="w-full h-screen " />

        {/* Middle Image (Board) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <img
            src={board}
            alt="Middle"
            className="max-w-[850px] max-h-[550px] h-auto"
          />
        </div>

        {/* Top Image (Inner Board) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <img
            src={innerBoard}
            alt="Top"
            className="w-[900px] max-w-[700px] max-h-[600px] h-auto"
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
