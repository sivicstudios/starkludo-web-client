import React from "react";

interface AvatarProps {
  src: string;
  text: string;
  isSelected: boolean;
  onClick: () => void;
}

const Gem: React.FC<AvatarProps> = ({ src, isSelected, onClick }) => {
  return (
    <div
      className="flex- items-center justify-center relative cursor-pointer"
      onClick={onClick}
    >
      {isSelected && (
        <img
          src="/game-assets/images/image-overlay.svg" // Circle overlay image
          alt="Selected"
          className="absolute top-[0px] pb-10  w-full h-auto scale-y-[200%] scale-x-[180%]"
        />
      )}

      <img src={src} alt="Avatar" className="w-20 h-20 rounded-md" />
    </div>
  );
};

export default Gem;
