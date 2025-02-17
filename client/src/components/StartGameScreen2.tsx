import React from "react";
import StartGameScreenComponent from "./StartGameScreenComponent";

const StartGameScreen2 = () => {
  return (
    <StartGameScreenComponent
      buttons={[
        { text: "PLAY", path: "/thestart" },
        { text: "LEADERBOARD", path: "/leaderboard" },
        { text: "TOOLBOX", path: "/toolbox" },
        { text: "SETTINGS", path: "/settings" },
        { text: "HELP", path: "/help" },
      ]}
    />
  );
};

export default StartGameScreen2;
