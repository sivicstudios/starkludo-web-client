import React from "react";
import Board from "./Board";

import BrownButton from "./BrownButton";
import LightButton from "./LightButton";
import divider from "../assets/images/divider.svg";
import PlayerTable from "./PlayersTable";

const LeaderboardScreen = () => {
  return (
    <Board
      boardClassName="max-w-[850px] max-h-[550px] h-auto "
      innerBoardClassName="w-[900px] max-w-[700px] max-h-[600px] h-auto"
      className="absolute inset-0 flex justify-center items-center h-screen"
    >
      <div className="h-screen flex flex-col justify-center ">
        <h1 className="text-[#000000] text-[18px] font-bold ">LEADERBOARD</h1>
        <div className="flex gap-4 justify-center items-center">
          <div className="pb-[210px] flex flex-col gap-5">
            <BrownButton text="Weekly Top" className="text-[18px]" />
            <LightButton text="Monthly Top" />
          </div>
          <div>
            <img src={divider} alt="" className="h-[350px] mt-6" />
          </div>
          <div>
            <PlayerTable />
            <div className="mt-[70px] pl-4 flex gap-5">
              <BrownButton text="Friends" className="text-[18px]" />
              <LightButton text="Global" />
            </div>
          </div>
        </div>
      </div>
    </Board>
  );
};

export default LeaderboardScreen;
