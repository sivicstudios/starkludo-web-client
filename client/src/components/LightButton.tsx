import React from "react";
import lightButton from "../assets/images/transparentButtonBox.svg";

interface ImageButtonProps {
  text?: string;
  onClick?: () => void;
  className?: string;
}

const LightButton: React.FC<ImageButtonProps> = ({
  text,
  className,
  onClick,
}) => {
  return (
    <div
      className={`${className} text-[16px] w-[150px] h-[50px] flex items-center justify-center bg-no-repeat bg-contain bg-center text-[#854d15] font-extralight `}
      style={{ backgroundImage: `url(${lightButton})` }}
      onClick={onClick}
    >
      {text}
    </div>
  );
};

export default LightButton;
