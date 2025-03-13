import React from "react";
import PlayGameScreenComponent from "./PlayGameScreenComponent";

const ToolboxScreen = () => {
  return (
    <PlayGameScreenComponent
      playButtonText="TOOLBOX"
      buttons={[
        { text: "SELECT BOARD", path: "/boardselection" },
        { text: "YOUR AVATAR", path: "/avatarselection" },
        { text: "CHOOSE DICE", path: "/selectdice" },
        { text: "CHOOSE PIECE", path: "/pieceselection" },
      ]}
    />
  );
};

export default ToolboxScreen;
