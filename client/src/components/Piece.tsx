/* eslint-disable no-undef */
import React from "react";

interface pieceProps {
  image: string;
  number?: number;
  className?: string;
}

const Piece: React.FC<pieceProps> = ({ image, number, className }) => {
  return (
    <div className="relative w-16 h-16 flex justify-center">
      <img
        src={image}
        alt={`Number ${number}`}
        className={`w-[50px] h-[50px] ${className}`}
      />
      <span className="absolute text-[#ead3b3] text-[24px] font-bold">
        {number}
      </span>
    </div>
  );
};
export default Piece;
