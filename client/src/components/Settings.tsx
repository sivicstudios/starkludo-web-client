import React, { useState } from "react";
import "../styles/Settings.scss";
import horizontalLine from "../assets/images/horizontalLine.svg";
import music_off from "../assets/images/settings/music-off.svg";
import music_on from "../assets/images/settings/music-on.svg";
import sound_off from "../assets/images/settings/sound-off.svg";
import sound_on from "../assets/images/settings/sound-on.svg";
import { useNavigate } from "react-router-dom";

import Board from "./Board";
import { useSound } from "../context/sound-context";
import LightButton from "./LightButton";

const Settings: React.FC = () => {
  const [soundLevel, setSoundLevel] = useState(5);
  const [musicLevel, setMusicLevel] = useState(5);

  const [difficultyLevel, setDifficultyLevel] = useState("Beginner");
  const levels = ["Beginner", "Experienced", "Professional"];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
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
        className={`settings-select-btn ${
          currentValue >= level ? "settings-select-btn-active" : ""
        }`}
        onClick={() => handleSettingChange(type, level)}
      ></button>
    ));
  const navigate = useNavigate();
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
                        setMusicVolume(0);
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
                        setMusicVolume(1.0)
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
                      onClick={() => handleSettingChange("music", -1)}
                    />
                    {renderLevelButtons(
                      "music",
                      musicLevel,
                      Array.from({ length: 10 }, (_, i) => i)
                    )}
                    <img
                      src={music_on}
                      alt="Music On"
                      onClick={() => handleSettingChange("music", 9)}
                    />
                  </div>
                </div>

                {/* Difficulty Settings */}
                {/* <div className="settings-difficulty">
                  <h3 className="settings-title flex items-start">
                    Difficulty
                  </h3>
                  <div className="flex space-x-2">
                    {levels.map((level) => (
                      <LightButton
                        text={level}
                        key={level}
                        onClick={() => setDifficultyLevel(level)}
                        className={`text-[16px] w-[150px] h-[50px] flex items-center justify-center 
                        bg-no-repeat bg-contain bg-center text-[#854d15] font-extralight transition-all ${
                          difficultyLevel === level ? "text-[#854d15]" : ""
                        }`}
                      />
                    ))}
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </Board>
    </div>
  );
};

export default Settings;
