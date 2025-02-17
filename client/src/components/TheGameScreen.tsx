import React from "react";
import PlayGameScreenComponent from "./PlayGameScreenComponent";

const TheGameScreen = () => {
  return (
    <PlayGameScreenComponent
      playButtonText="START"
      buttons={[
        { text: "QUICK MATCH", path: "/quickmatch" },
        { text: "CREATE GAME", path: "/createGame" },
        { text: "JOIN GAME", path: "/join" },
        { text: "SINGLE PLAYER", path: "/singleplayer" },
      ]}
    />
  );
};

export default TheGameScreen;
