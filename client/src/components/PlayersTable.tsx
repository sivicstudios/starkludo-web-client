import React from "react";
import { Players } from "./Players";

const PlayerTable: React.FC = () => {
  return (
    <div className=" mx-auto rounded-lg overflow-auto max-h-[200px]">
      <table className=" max-w-[600px] w-full text-left border-collapse ">
        <thead className="sticky top-0 shadow-md z-10">
          <tr className="text-[#854d15]  text-[15px]  pr-1 uppercase">
            <th className="pb-2 pl-4 font-extralight">Players</th>
            <th className="pb-2 pl-4 font-extralight">Games Played</th>
            <th className="pb-2 pl-4 font-extralight">Time Spent</th>
            <th className="pb-2 pl-4 pr-4 font-extralight">Wins</th>
          </tr>
        </thead>
        <tbody className=" pt-3 h-[190px]">
          {Players.map((player, index) => (
            <tr
              key={index}
              className="text-[#854d15] z-0 font-extralight text-[13px]"
            >
              <td className="py-2 pl-4">{player.name}</td>
              <td className="py-2 pl-4">{player.gamesPlayed}</td>
              <td className="py-2 pl-4">{player.timeSpent}</td>
              <td className="py-2 pl-4">{player.wins}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PlayerTable;
