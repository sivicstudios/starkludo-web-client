import Board from "./Board";
import LightButton from "./LightButton";
import divider from "../assets/images/divider.svg";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import board from "../assets/images/board.png"


const BoardSelector = () => {
    const [selectedId, setSelectedId] = useState<number | null>(1);
    const [boardType, setBoardType] = useState<"classics" | "wooden" | "retro" | "modern">("classics");
    useEffect(() => {
        if (boardType !== "classics") {
            toast.info("Coming soon!")
        }
    }, [boardType]);
    return (
        <Board
            boardClassName="max-w-[850px] max-h-[550px] h-auto "
            innerBoardClassName="w-[900px] max-w-[700px] max-h-[600px] h-auto"
            className="absolute inset-0 flex justify-center items-center h-screen"
        >
            <div className="h-screen flex flex-col justify-center">
                <h1 className="text-[#854d15] text-[24px] text-center ml-14 font-normal ">
                    CHOOSE BOARD
                </h1>
                <div className="flex gap-4 justify-center px-20 items-center">
                    <div className=" flex flex-col gap-5">
                        <LightButton
                            text={"Classics Board"}
                            style={{
                                backgroundPosition: "center",
                                backgroundOrigin: "border-box",
                                backgroundRepeat: "no-repeat",
                                backgroundSize: "cover",
                                backgroundImage: `url(${boardType ==
                                    "classics" ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
                            }}
                            onClick={() => setBoardType("classics")}
                            className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${boardType ==
                                "classics" ? "text-[#EAD3B380]" : "text-[#854d15]"
                                }`}
                        />
                        <LightButton
                            text={"Wooden Board"}
                            style={{
                                backgroundPosition: "center",
                                backgroundOrigin: "border-box",
                                backgroundRepeat: "no-repeat",
                                backgroundSize: "cover",
                                backgroundImage: `url(${boardType ==
                                    "wooden" ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
                            }}
                            onClick={() => setBoardType("wooden")}
                            className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${boardType ==
                                "wooden" ? "text-[#EAD3B380]" : "text-[#854d15]"
                                }`}
                        />
                        <LightButton
                            text={"Retro Board"}
                            style={{
                                backgroundPosition: "center",
                                backgroundOrigin: "border-box",
                                backgroundRepeat: "no-repeat",
                                backgroundSize: "cover",
                                backgroundImage: `url(${boardType ==
                                    "retro" ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
                            }}
                            onClick={() => setBoardType("retro")}
                            className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${boardType ==
                                "retro" ? "text-[#EAD3B380]" : "text-[#854d15]"
                                }`}
                        />
                        <LightButton
                            text={"Modern Board"}
                            style={{
                                backgroundPosition: "center",
                                backgroundOrigin: "border-box",
                                backgroundRepeat: "no-repeat",
                                backgroundSize: "cover",
                                backgroundImage: `url(${boardType ==
                                    "modern" ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
                            }}
                            onClick={() => setBoardType("modern")}
                            className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${boardType ==
                                "modern" ? "text-[#EAD3B380]" : "text-[#854d15]"
                                }`}
                        />
                    </div>
                    <div>
                        <img src={divider} alt="" className="h-[300px] mt-6" />
                    </div>
                    <div className="flex-1 justify-center mt-10 ml-10 items-center m-auto">
                        <div className="grid grid-cols-2 gap-14 place-items-center justify-center mb-2">
                        <img className="w-[300px]" src={board} alt="board" />  
                        </div>
                        <LightButton
                            text="Select Board"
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

export default BoardSelector;
