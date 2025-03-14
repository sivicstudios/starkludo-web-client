import React from "react";


interface ImageButtonProps {
  text?: string;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

const LightButton: React.FC<ImageButtonProps> = ({
  text,
  className,
  onClick,
  style
}) => {
  return (
    <div
      style={style}
      className={`${className} text-[16px] transition-all duration-300 ease-in-out transform hover:scale-105 hover:brightness-110 w-[180px] h-[47.21px] flex items-center justify-center border-none outline-none shadow-none font-extralight `}
      onClick={onClick}
    >
      {text}
    </div>
  );
};

export default LightButton;
