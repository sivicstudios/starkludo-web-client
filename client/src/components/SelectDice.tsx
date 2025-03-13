import React, { useEffect, useState } from "react";
import Board from "./Board";
import LightButton from "./LightButton";
import divider from "../assets/images/divider.svg";
import { toast } from "react-toastify";

const SelectDice = () => {

    const [diceType, setDiceType] = useState<"classic" | "wooden" | "retro" | "unique">("classic");
  
    useEffect(() => {
      if(diceType !== "classic"){
        toast.info("Coming soon!")
      }
    }, [diceType]);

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
            <LightButton
              text={"Classics Dice"}
              style={{
                backgroundPosition: "center",
                backgroundOrigin: "border-box",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundImage: `url(${diceType ==
                  "classic" ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
              }}
              onClick={() => setDiceType("classic")}
              className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${diceType ==
                "classic" ? "text-[#EAD3B380]" : "text-[#854d15]"
                }`}
            />
            <LightButton
              text={"Wooden Dice"}
              style={{
                backgroundPosition: "center",
                backgroundOrigin: "border-box",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundImage: `url(${diceType ==
                  "wooden" ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
              }}
              onClick={() => setDiceType("wooden")}
              className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${diceType ==
                "wooden" ? "text-[#EAD3B380]" : "text-[#854d15]"
                }`}
            />
            <LightButton
              text={"Retro Dice"}
              style={{
                backgroundPosition: "center",
                backgroundOrigin: "border-box",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundImage: `url(${diceType ==
                  "retro" ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
              }}
              onClick={() => setDiceType("retro")}
              className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${diceType ==
                "retro" ? "text-[#EAD3B380]" : "text-[#854d15]"
                }`}
            />
            <LightButton
              text={"Unique Dice"}
              style={{
                backgroundPosition: "center",
                backgroundOrigin: "border-box",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundImage: `url(${diceType ==
                  "unique" ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
              }}
              onClick={() => setDiceType("unique")}
              className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${diceType ==
                "unique" ? "text-[#EAD3B380]" : "text-[#854d15]"
                }`}
            />
          </div>
          <div>
            <img src={divider} alt="" className="h-[300px] mt-6" />
          </div>
          <div className="flex-1">
            <div className="flex mb-10">
              <img className="w-[150px]" src="/game-assets/images/dice-1.png" alt="dices"  />
              <img className="w-[150px]" src="/game-assets/images/dice-2.png" alt="dices"  />
            </div>
            <LightButton
              text="Select Dice"
              style={{
                backgroundPosition: "center",
                backgroundOrigin: "border-box",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover", // Ensure the background covers the button
                backgroundImage: `url("/game-assets/images/lightbutton-active.svg")`,
              }}
              className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all text-white"
                }`}
            />
          </div>
        </div>
      </div>
    </Board>
  );
};

export default SelectDice;
