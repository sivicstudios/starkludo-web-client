import React from "react";
import brownButton from "../assets/images/brownButtonBox.svg";

interface ImageButtonProps {
  text?: string;
  onClick?: () => void;
  className?: string;
}

const BrownButton: React.FC<ImageButtonProps> = ({
  text,
  className,
  onClick,
}) => {
  return (
    <div
      className={`${className} w-[150px] h-[50px] flex items-center justify-center bg-no-repeat bg-contain bg-center text-[#ead3b3] font-normal text-lg`}
      style={{ backgroundImage: `url(${brownButton})` }}
      onClick={onClick}
    >
      {text}
    </div>
  );
};

export default BrownButton;
