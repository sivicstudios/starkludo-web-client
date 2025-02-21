import React from "react";
import ButtonCard from "./Button";
import { useNavigate } from "react-router-dom";
import TreeSvg from "./TreeSvg";
import LeafSvg from "./LeafSvg";

interface StartGameScreenProps {
  buttons: { text: string; path: string }[];
}

const StartGameScreenComponent: React.FC<StartGameScreenProps> = ({
  buttons,
}) => {
  const navigate = useNavigate();

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Ensure TreeSvg fills the full screen */}
        <TreeSvg className="absolute inset-0 w-full h-full object-cover" />

        {/* Floating Leaf at the top */}
        <div className="absolute h-[100px] w-[100px]">
          <LeafSvg className="absolute top-[-290px] left-0" />
        </div>

        {/* Buttons in the center */}
        <div className="absolute flex flex-col items-center justify-center gap-2">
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
                <LeafSvg className="absolute top-[-50px] right-[-50px]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StartGameScreenComponent;
