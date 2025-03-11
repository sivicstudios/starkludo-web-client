import React from "react";
import PlayGameScreenComponent from "./PlayGameScreenComponent";

const ToolboxScreen = () => {
  return (
    <PlayGameScreenComponent
      playButtonText="TOOL BOX"
      buttons={[
        { text: "SELECT BOARD", path: "/BoardSelector" },
        { text: "YOUR AVATAR", path: "/AVATARSELECTOR" },
        { text: "CHOOSE DICE", path: "/selectdice" },
        { text: "CHOOSE PIECE", path: "/pieceSelector" },
      ]}
    />
  );
};

export default ToolboxScreen;
