import React from "react";
import wood from "../../src/assets/images/tree.svg";
import leaf from "../../src/assets/images/leaf.svg";
import ButtonCard from "./Button2";
import { useNavigate } from "react-router-dom";
import PlayButton from "./PlayButton";

const TheGameScreen = () => {
  const navigate = useNavigate();
  return (
    <div
      className="w-full h-full  flex  justify-center items-center max-w-[522px]
     m-auto"
    >
      <div className="relative flex items-center justify-center">
        <img src={wood} alt="" className="h-[600px]" />
        <div className="absolute top-[-10px] right-[-130px] flex items-center justify-center">
          <PlayButton className="" text="PLAY" />
        </div>
        <div className="absolute flex-col items-center justify-center gap-4">
          <div className="relative">
            <ButtonCard
              text="QUICK MATCH"
              onClick={() => navigate("/thestart")}
            />
            <img
              src={leaf}
              alt=""
              className="absolute top-[-50px] left-[-50px]"
            />
          </div>
          <ButtonCard
            text="CREATE GAME"
            onClick={() => navigate("/createGame")}
          />
          <ButtonCard text="JOIN GAME" onClick={() => navigate("/toolbox")} />

          <div className="relative">
            <ButtonCard
              text="SINGLE PLAYER"
              onClick={() => navigate("/help")}
            />
            <img
              src={leaf}
              alt=""
              className="absolute bottom-[-60px] right-[-80px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheGameScreen;
