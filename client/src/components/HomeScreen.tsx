import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import leftTie from "../assets/images/left-tie.svg";
import rightTie from "../assets/images/right-tie.svg";
import ButtonCard from "./Button2";

const HomeScreen: React.FC = () => {
    const [fontLoaded, setFontLoaded] = useState(false);
    const navigate = useNavigate();
    const loadFonts = async () => {
        await document.fonts.ready;
        setTimeout(() => {
            setFontLoaded(true);
        }, 100);
    };

    useEffect(() => {
        loadFonts();
    }, []);
    return (
        <div className="w-full h-screen flex flex-col justify-center items-center">
            <div style={{
                opacity: fontLoaded ? 1 : 0,
                pointerEvents: fontLoaded ? "auto" : "none",
                transition: "opacity 1s ease-in-out",
            }} className="w-fit max-w-[1250px] h-fit flex flex-col justify-center items-center">
                <div className="w-full flex items-center justify-center">
                    <p className="bg-text pt-1 w-full flex items-center justify-center">
                        <span className="text-[140px] mb-12 ">StarkLudo</span>
                    </p>
                </div>
                <div className="w-screen pb-16 flex justify-center items-center">
                    <div className="flex-1 relative">
                        <img src={leftTie} alt="tie" className="w-full" />
                    </div>
                    <div className="flex absolute justify-center m-auto items-center">
                        <ButtonCard
                            onClick={() => navigate("/start")}
                            text="Launch game"
                            className="relative left-[200px] top-28 transform -translate-x-1/2 -translate-y-1/2"
                        />
                    </div>
                    <div className="flex-1">
                        <img src={rightTie} alt="tie" className="w-full" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomeScreen;
