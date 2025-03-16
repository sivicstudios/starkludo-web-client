import React from "react";
import PlayGameScreenComponent from "./PlayGameScreenComponent";

const TheGameScreen = () => {
  return (
    <PlayGameScreenComponent
      playButtonText="PLAY"
      buttons={[
        // { text: "QUICK MATCH", path: "/quickmatch" },
        { text: "CREATE GAME", path: "/createGame" },
        { text: "JOIN GAME", path: "/join" },
        { text: "SINGLE PLAYER (PLAY WITH AI)", path: "/quickmatch" },
      ]}
    />
  );
};

export default TheGameScreen;
