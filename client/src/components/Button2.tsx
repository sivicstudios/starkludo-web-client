import React from "react";
import brownBg from "../assets/images/brown_img_bg.svg";
import woodenBg from "../assets/images/wooden-img-bg.svg";

interface ButtonCardProps {
  text: string;
  onClick?: () => void;
  className?: string;
}

const ButtonCard: React.FC<ButtonCardProps> = ({
  text,
  onClick,
  className,
}) => {
  return (
    <button
      className={`${className} relative min-w-[280px] h-auto flex items-center justify-center m-auto`}
      onClick={onClick}
    >
      {/* Background Image */}
      <div className="relative w-full">
        <img src={woodenBg} alt="light background" className="w-full h-auto" />

        {/* Overlay Image */}
        <div className="absolute top-1/2 left-1/2 w-[260px] h-auto transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
          <img src={brownBg} alt="wooden bg" className="w-full h-auto" />

          <span className="absolute text-[#854515] font-bold text-[24px] text-center w-[90%]">
            {text}
          </span>
        </div>
      </div>
    </button>
  );
};

export default ButtonCard;
