import React from "react";

import ButtonBg from "./svg/ButtonBg";
import CenteredButtonBg from "./svg/CenteredButtonBg";

interface ButtonCardProps {
  text: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean
}

const ButtonCard: React.FC<ButtonCardProps> = ({
  text,
  onClick,
  className,
  disabled
}) => {
  return (
    <button
      className={`${className} transition-all duration-300 ease-in-out transform hover:scale-105 hover:brightness-110 relative min-w-[280px] h-fit flex items-center leading-none justify-center m-auto disabled:cursor-not-allowed`}
      onClick={onClick}
      disabled={disabled}
    >
      {/* Background Image */}
      <div className="relative w-full">
        <ButtonBg />

        {/* Overlay Image */}
        <div className="absolute top-1/2 left-1/2 w-[260px] h-auto transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
          <CenteredButtonBg />

          <span className="absolute text-[#854515] font-normal text-[24px] text-center w-[90%]">
            {text}
          </span>
        </div>
      </div>
    </button>
  );
};

export default ButtonCard;
