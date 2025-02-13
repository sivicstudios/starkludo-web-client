import React from "react";
import wood from "../../src/assets/images/tree.svg";
import leaf from "../../src/assets/images/leaf.svg";
import ButtonCard from "./Button2";
import { useNavigate } from "react-router-dom";

const StartGameScreen2 = () => {
  const navigate = useNavigate();
  return (
    <div
      className="w-full h-full  flex  justify-center items-center max-w-[522px]
     m-auto"
    >
      <div className="relative flex items-center justify-center">
        <img src={wood} alt="" className="h-[600px]" />
        <div className="absolute h-[100px] w-[100px]">
          <img src={leaf} alt="" className="absolute top-[-290px] left-0 " />
        </div>
        <div className="absolute flex-col items-center justify-center gap-4">
          <div className="relative">
            <ButtonCard text="PLAY" onClick={() => navigate("/thestart")} />
            <img
              src={leaf}
              alt=""
              className="absolute top-[-50px] left-[-50px]"
            />
          </div>
          <ButtonCard
            text="LEADERBOARD"
            onClick={() => navigate("/leaderboard")}
          />
          <ButtonCard text="TOOLBOX" onClick={() => navigate("/toolbox")} />
          <ButtonCard text="SETTINGS" onClick={() => navigate("/settings")} />
          <div className="relative">
            <ButtonCard text="HELP" onClick={() => navigate("/help")} />
            <img
              src={leaf}
              alt=""
              className="absolute top-[-50px] right-[-50px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartGameScreen2;
