import React from "react";
import StartGameScreenComponent from "./StartGameScreenComponent";
import ConnectWalletSignPost from "./ConnectWalletSignPost";

const StartGameScreen = () => {
  return (
    <>
    <StartGameScreenComponent
      buttons={[
        { text: "PLAY", path: "/thestart" },
        { text: "LEADERBOARD", path: "/leaderboard" },
        { text: "TOOLBOX", path: "/toolbox" },
        { text: "SETTINGS", path: "/settings" },
        { text: "HELP", path: "/help" },
      ]} /><ConnectWalletSignPost className="absolute bottom-0 right-0" />
      </>
  );
};

export default StartGameScreen;
