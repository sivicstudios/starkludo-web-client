import React from "react";
import wood from "../../src/assets/images/tree.svg";
import leaf from "../../src/assets/images/leaf.svg";
import ButtonCard from "./Button2";
import { useNavigate } from "react-router-dom";
import PlayButton from "./PlayButton";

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
    <div className="w-full h-full flex justify-center items-center max-w-[522px] m-auto">
      <div className="relative flex items-center justify-center">
        <img src={wood} alt="" className="h-screen" />
        <div className="absolute top-[-10px] right-[-130px] flex items-center justify-center">
          <PlayButton text={playButtonText} className={""} />
        </div>
        <div className="absolute flex-col items-center justify-center gap-4">
          {buttons.map((button, index) => (
            <div key={index} className="relative">
              <ButtonCard
                text={button.text}
                onClick={() => navigate(button.path)}
              />
              {index === 0 && (
                <img
                  src={leaf}
                  alt=""
                  className="absolute top-[-50px] left-[-50px]"
                />
              )}
              {index === buttons.length - 1 && (
                <img
                  src={leaf}
                  alt=""
                  className="absolute bottom-[-60px] right-[-80px]"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlayGameScreenComponent;
