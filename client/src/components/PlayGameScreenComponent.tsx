import React from "react";
import ButtonCard from "./Button";
import { useNavigate } from "react-router-dom";
import PlayButton from "./PlayButton";
import TreeSvg from "./TreeSvg";
import LeafSvg from "./LeafSvg";

interface GameScreenProps {
  buttons: { text: string; path: string }[];
  playButtonText?: string;
}

const PlayGameScreenComponent: React.FC<GameScreenProps> = ({
  buttons,
  playButtonText = "PLAY",
}) => {
  const navigate = useNavigate();

  return (
    <div className="relative flex justify-center items-center w-screen h-screen m-auto">
      <div className="relative flex items-center justify-center w-full h-full">
        {/* Ensure TreeSvg fills the entire screen */}
        <TreeSvg className="absolute inset-0 w-full h-full object-cover" />

        {/* Center the Play button at the top of TreeSvg */}
        <div className="absolute top-6 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <PlayButton text={playButtonText} onClick={() => {
            navigate('/quickmatch')
          }} />
        </div>

        <div className="absolute flex flex-col items-center justify-center gap-4">
          {buttons.map((button, index) => (
            <div key={index} className="relative">
              <ButtonCard
                text={button.text}
                onClick={() => navigate(button.path)}
              />
              {index === 0 && (
                <LeafSvg className="absolute top-[-50px] left-[-50px]" />
              )}
              {index === buttons.length - 1 && (
                <LeafSvg className="absolute bottom-[-60px] right-[-80px]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlayGameScreenComponent;
