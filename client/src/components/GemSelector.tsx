import Board from "./Board";
import LightButton from "./LightButton";
import BrownButton from "./BrownButton";
import divider from "../assets/images/divider.svg";
import { useEffect, useState } from "react";
import Gem from "./Gem";
import { toast } from "react-toastify";

const gems = [
  { id: 1, src: "/game-assets/images/gem-blue.svg", text: "blue" },
  { id: 2, src: "/game-assets/images/gem-lemon.svg", text: "green" },
  { id: 3, src: "/game-assets/images/gem-orange.svg ", text: "orange" },
  { id: 4, src: "/game-assets/images/gem-pink.svg", text: "pink" },
];
const GemSelector = () => {
  const [selectedId, setSelectedId] = useState<number | null>(1);
  const [pieceType, setPieceType] = useState<"coloured" | "nft" | "retro" | "wooden">("coloured");
    useEffect(() => {
      if (pieceType !== "coloured") {
        toast.info("Coming soon!")
      }
    }, [pieceType]);
  return (
    <Board
      boardClassName="max-w-[850px] max-h-[550px] h-auto "
      innerBoardClassName="w-[900px] max-w-[700px] max-h-[600px] h-auto"
      className="absolute inset-0 flex justify-center items-center h-screen"
    >
      <div className="h-screen flex flex-col justify-center">
        <h1 className="text-[#854d15] text-[24px] text-center ml-14 font-normal ">
          CHOOSE PIECE
        </h1>
        <div className="flex gap-4 justify-center px-20 items-center">
          <div className=" flex flex-col gap-5">
            <LightButton
              text={"Coloured"}
              style={{
                backgroundPosition: "center",
                backgroundOrigin: "border-box",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundImage: `url(${pieceType ==
                  "coloured" ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
              }}
              onClick={() => setPieceType("coloured")}
              className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${pieceType ==
                "coloured" ? "text-[#EAD3B380]" : "text-[#854d15]"
                }`}
            />
            <LightButton
              text={"NFT Theme"}
              style={{
                backgroundPosition: "center",
                backgroundOrigin: "border-box",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundImage: `url(${pieceType ==
                  "nft" ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
              }}
              onClick={() => setPieceType("nft")}
              className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${pieceType ==
                "nft" ? "text-[#EAD3B380]" : "text-[#854d15]"
                }`}
            />
            <LightButton
              text={"Wooden Theme"}
              style={{
                backgroundPosition: "center",
                backgroundOrigin: "border-box",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundImage: `url(${pieceType ==
                  "wooden" ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
              }}
              onClick={() => setPieceType("wooden")}
              className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${pieceType ==
                "wooden" ? "text-[#EAD3B380]" : "text-[#854d15]"
                }`}
            />
            <LightButton
              text={"Retro Theme"}
              style={{
                backgroundPosition: "center",
                backgroundOrigin: "border-box",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundImage: `url(${pieceType ==
                  "retro" ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
              }}
              onClick={() => setPieceType("retro")}
              className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${pieceType ==
                "retro" ? "text-[#EAD3B380]" : "text-[#854d15]"
                }`}
            />
          </div>
          <div>
            <img src={divider} alt="" className="h-[300px] mt-6" />
          </div>
          <div className="flex-1 justify-center mt-10 ml-10 items-center m-auto">
            <div className="grid grid-cols-2 gap-14 place-items-center justify-center mb-2">
              {gems.map((gem) => (
                <div key={gem.id} className="flex flex-col items-center gap-2">
                  {/* Display text above the gem */}
                  <span className="text-[#854d15]  font-light">{gem.text}</span>
                  <Gem
                    text={gem.text}
                    src={gem.src}
                    isSelected={gem.id === selectedId}
                    onClick={() => setSelectedId(gem.id)}
                  />
                </div>
              ))}
            </div>
            <LightButton
              text="Select Piece"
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
    </Board>
  );
};

export default GemSelector;
