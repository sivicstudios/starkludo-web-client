import React from "react";
import { Players } from "./Players";

const PlayerTable: React.FC = () => {
  return (
    <div className="mx-auto rounded-lg h-[200px] overflow-auto max-w-[600px]">
      <table className="w-full text-left ">
        {/* Sticky Table Header */}
        <thead className="sticky top-0 shadow-md z-100 bg-[#EAD3B3]">
          <tr className="text-[#854d15] text-[15px] uppercase">
            <th className="pb-2 pl-4 font-extralight">Players</th>
            <th className="pb-2 pl-4 font-extralight">Games Played</th>
            <th className="pb-2 pl-4 font-extralight">Time Spent</th>
            <th className="pb-2 pl-4 pr-4 font-extralight">Wins</th>
          </tr>
        </thead>

        {/* Scrollable Table Body */}
        <tbody className=" ">
          {Players.map((player, index) => (
            <tr
              key={index}
              className="text-[#854d15] font-extralight text-[13px]  w-full"
            >
              <td className="py-2 pl-4 flex-1">{player.name}</td>
              <td className="py-2 pl-4 flex-1">{player.gamesPlayed}</td>
              <td className="py-2 pl-4 flex-1">{player.timeSpent}</td>
              <td className="py-2 pl-4 flex-1">{player.wins}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PlayerTable;
