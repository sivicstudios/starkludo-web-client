import React, { useState } from "react";
import Board from "./Board";

import BrownButton from "./BrownButton";
import LightButton from "./LightButton";
import divider from "../assets/images/divider.svg";
import PlayerTable from "./PlayersTable";

const LeaderboardScreen = () => {
  const [isMonthly, setIsMonthly] = useState(true);
  return (
    <Board
      boardClassName="max-w-[850px] max-h-[550px] h-auto "
      innerBoardClassName="w-[900px] max-w-[700px] max-h-[600px] h-auto"
      className="absolute inset-0 flex justify-center items-center h-screen"
    >
      <div className="h-screen flex flex-col justify-center ">
        <h1 className="text-[#854d15] text-[18px] font-bold ">LEADERBOARD</h1>
        <div className="flex gap-4 justify-center items-center">
          <div className="pb-[210px] flex flex-col gap-5">
            <LightButton
              text={"Monthly Top"}
              style={{
                backgroundPosition: "center",
                backgroundOrigin: "border-box",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundImage: `url(${isMonthly ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
              }}
              onClick={() => setIsMonthly(true)}
              className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${isMonthly  ? "text-[#EAD3B380]" : "text-[#854d15]"
                }`}
            />
            <LightButton
              text={"Weekly Top"}
              style={{
                backgroundPosition: "center",
                backgroundOrigin: "border-box",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundImage: `url(${!isMonthly ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
              }}
              onClick={() => setIsMonthly(false)}
              className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${!isMonthly  ? "text-[#EAD3B380]" : "text-[#854d15]"
                }`}
            />
          </div>
          <div>
            <img src={divider} alt="" className="h-[350px] mt-6" />
          </div>
          <div>
            <PlayerTable />
            <div className="mt-[70px] pl-4 flex gap-5">
              <LightButton
                text="Friends"
                style={{
                  backgroundPosition: "center",
                  backgroundOrigin: "border-box",
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "cover",
                  backgroundImage: `url("/game-assets/images/lightbutton-active.svg")`,
                }}
                className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all text-white"
                }`}
              />
              <LightButton
                text="Globals"
                style={{
                  backgroundPosition: "center",
                  backgroundOrigin: "border-box",
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "cover",
                  backgroundImage: `url("/game-assets/images/lightbutton-active.svg")`,
                }}
                className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all text-white"
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </Board>
  );
};

export default LeaderboardScreen;
