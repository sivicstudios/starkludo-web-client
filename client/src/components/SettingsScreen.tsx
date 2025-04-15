// eslint-disable-next-line @typescript-eslint/no-explicit-any
import React, { useState } from "react";
import "../styles/Settings.scss";
import horizontalLine from "../assets/images/horizontalLine.svg";
import music_off from "../assets/images/settings/music-off.svg";
import music_on from "../assets/images/settings/music-on.svg";
import sound_off from "../assets/images/settings/sound-off.svg";
import sound_on from "../assets/images/settings/sound-on.svg";
import Board from "./Board";
import { useSound } from "../context/sound-context";
import LightButton from "./LightButton";

const SettingsScreen: React.FC = () => {
  const [soundLevel, setSoundLevel] = useState(2);
  const [musicLevel, setMusicLevel] = useState(2);

  const [difficultyLevel, setDifficultyLevel] = useState("Beginner");
  const levels = ["Beginner", "Experienced", "Professional"];
  const handleSettingChange = (type: string, value: any) => {
    switch (type) {
      case "sound":
        setSoundLevel(value);
        break;
      case "music":
        setMusicLevel(value);
        break;
      case "difficulty":
        setDifficultyLevel(value);
        break;
      default:
        break;
    }
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderLevelButtons = (
    type: string,
    currentValue: number | string,
    levels: any[]
  ) =>
    levels.map((level, index) => (
      <button
        key={`${type}-${index}`}
        type="button"
        className={`settings-select-btn ${currentValue >= level ? "settings-select-btn-active" : ""
          }`}
        onClick={() => {
          if (type == "sound") {
            setSfxVolume((index + 1) / 10)
          } else {
            setMusicVolume((index + 1) / 10)
          }
          handleSettingChange(type, level);
        }}
      ></button>
    ));
  const { setMusicVolume, setSfxVolume } = useSound()
  return (
    <div>
      <Board>
        <div className="h-screen flex flex-col justify-center">
          <div className="settings-box absolute h-screen flex flex-col justify-center items-center top-[30px] left-[70px] overflow-y-auto">
            {/* Game Settings */}
            <h1 className="ml-[90px] text-[#854d15] font-normal">SETTINGS</h1>
            <img src={horizontalLine} alt="" className="w-[500px] mt-3" />
            <div className="settings-game">
              <div className="settings-game-body">
                {/* Sound Settings */}
                <div className="settings-group">
                  <h3 className="settings-title flex items-start">Sound</h3>
                  <div className="settings-select">
                    <img
                      src={sound_off}
                      alt="Sound Off"
                      onClick={() => {
                        setSfxVolume(0);
                        handleSettingChange("sound", -1);
                      }}
                    />
                    {renderLevelButtons(
                      "sound",
                      soundLevel,
                      Array.from({ length: 10 }, (_, i) => i)
                    )}
                    <img
                      src={sound_on}
                      alt="Sound On"
                      onClick={() => {
                        setSfxVolume(1.0)
                        handleSettingChange("sound", 9)
                      }}
                    />
                  </div>
                </div>

                {/* Music Settings */}
                <div className="settings-group">
                  <h3 className="settings-title flex items-start">Music</h3>
                  <div className="settings-select">
                    <img
                      src={music_off}
                      alt="Music Off"
                      onClick={() => {
                        setMusicVolume(0)
                        handleSettingChange("music", -1)
                      }}
                    />
                    {renderLevelButtons(
                      "music",
                      musicLevel,
                      Array.from({ length: 10 }, (_, i) => i)
                    )}
                    <img
                      src={music_on}
                      alt="Music On"
                      onClick={() => {
                        setMusicVolume(1)
                        handleSettingChange("music", 9)
                      }}
                    />
                  </div>
                </div>

                {/* Difficulty Settings */}
                <div className="settings-difficulty">
                  <h3 className="settings-title flex items-start">
                    Difficulty
                  </h3>
                  <div className="flex p gap-2 w-full">
                    {levels.map((level) => (
                      <LightButton
                        text={level}
                        key={level}
                        style={{
                          backgroundPosition: "center",
                          backgroundOrigin: "border-box",
                          backgroundRepeat: "no-repeat",
                          backgroundSize: "cover", // Ensure the background covers the button
                          backgroundImage: `url(${difficultyLevel == level ? "/game-assets/images/lightbutton-active.svg" : "/game-assets/images/lightbutton.svg"})`,
                        }}
                        onClick={() => setDifficultyLevel(level)}
                        className={`text-[16px] cursor-pointer flex items-center border-solid border justify-center font-extralight transition-all ${difficultyLevel == level ? "text-[#EAD3B380]" : "text-[#854d15]"
                          }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Board>
    </div>
  );
};

export default SettingsScreen;
