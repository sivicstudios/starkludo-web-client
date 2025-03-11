import React from "react";
import Board from "./Board";

import BrownButton from "./BrownButton";
import LightButton from "./LightButton";
import divider from "../assets/images/divider.svg";

const SelectDice = () => {
  return (
    <Board
      boardClassName="max-w-[850px] max-h-[550px] h-auto "
      innerBoardClassName="w-[900px] max-w-[700px] max-h-[600px] h-auto"
      className="absolute inset-0 flex justify-center items-center h-screen"
    >
      <div className="h-screen flex flex-col justify-center ">
        <h1 className="text-[#854d15] text-[24px] font-normal ">Choose Dice</h1>
        <div className="flex gap-4 justify-center px-20 items-center">
          <div className=" flex flex-col gap-5">
            <BrownButton text="Classics Dice" className=" " />
            <LightButton text="Wooden Dice" />
            <LightButton text="Retro Dice" />
            <LightButton text="Unique Dice" />
          </div>
          <div>
            <img src={divider} alt="" className="h-[300px] mt-6" />
          </div>
          <div className="flex-1">
            <LightButton text="Select Dice" className="m-auto" />
          </div>
        </div>
      </div>
    </Board>
  );
};

export default SelectDice;
