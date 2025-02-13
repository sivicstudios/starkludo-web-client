import React from "react";
import brownBg from "../assets/images/button_box  (1).svg";
import woodenBg from "../assets/images/slantwood.svg";

interface ButtonCardProps {
  text: string;
  onClick?: () => void;
  className: string;
}

const PlayButton: React.FC<ButtonCardProps> = ({
  text,
  onClick,
  className,
}) => {
  return (
    <button
      className="relative min-w-[300px] h-auto flex items-center justify-center m-auto"
      onClick={onClick}
    >
      {/* Background Image */}
      <div className="relative w-full">
        <img
          src={woodenBg}
          alt="light background"
          className="w-full h-[89px]"
        />

        {/* Overlay Image */}
        <div className="absolute top-1/2 left-1/2 w-[280px] h-auto transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
          <img src={brownBg} alt="wooden bg" className="w-full h-[59px]" />

          <span className="absolute text-[#Ead3b3] font-normal text-[15px] text-center w-[90%]">
            {text}
          </span>
        </div>
      </div>
    </button>
  );
};

export default PlayButton;
