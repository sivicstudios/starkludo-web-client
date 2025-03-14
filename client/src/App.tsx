import { useState, useEffect } from "react";
import { MemoryRouter as Router, Routes, Route } from "react-router-dom";
import { GameProvider } from "./context/game-context";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import { StarknetProvider } from "./starknet-provider";
import { DiceProvider } from "./context/dice-context";
import { ColorProvider } from "./context/color-context";
import MobileResponsiveWarning from "./components/MobileResponsiveWarning";
// import { SchemaType } from "./dojo/typescript/models.gen";
// import { createDojoStore, SDK } from "@dojoengine/sdk";
import toastBtn from "./assets/images/button-icon/close-btn-toast.svg";
import GameLayout from "./components/GameLayout";
import HomeScreen from "./components/HomeScreen";
import StartGameScreen from "./components/StartGameScreen";
import LeaderboardScreen from "./components/LeaderboardScreen";
import ToolboxScreen from "./components/ToolboxScreen";
import HelpScreen from "./components/HelpScreen";
// import SettingsScreen from "./components/SettingsScreen";
import { ModalProvider } from "./context/modal-context";
import TheGameScreen from "./components/TheGameScreen";
import { Modal } from "./components/Modal";
import CreateGame from "./components/CreateGame";
import JoinInvite from "./components/JoinInvite";
import SelectDice from "./components/SelectDice";
import Ludo from "./components/Ludo";
import AvatarSelector from "./components/AvatarSelector";
import GemSelector from "./components/GemSelector";
import Next from "./components/Next";
import { SoundProvider } from "./context/sound-context";
import QuickMatchScreen from "./components/QuickMatchScreen";
import GameStartCountDown from "./components/CountDownGameStart";
import SettingsScreen from "./components/SettingsScreen";
import BoardSelector from "./components/BoardSelector";

// const App = ({ sdk }: { sdk: SDK<SchemaType> }) => {
const App = () => {
  const [showMobileResponsiveWarning, setShowMobileResponsiveWarning] =
    useState(false);

  useEffect(() => {
    const trackScreenSize = () => {
      setShowMobileResponsiveWarning(window.innerWidth < 845);
    };

    trackScreenSize();

    window.addEventListener("resize", trackScreenSize);

    return () => {
      window.removeEventListener("resize", trackScreenSize);
    };
  }, []);

  return (
    <Router>
      {showMobileResponsiveWarning ? (
        <MobileResponsiveWarning />
      ) : (
        <>
          <ModalProvider>
            <StarknetProvider>
              <GameProvider>
                <ColorProvider>
                  <DiceProvider>
                    <SoundProvider>
                      <GameLayout>
                        <Routes>
                          <Route path="/" element={<HomeScreen />} />
                          <Route path="/settings" element={<SettingsScreen />} />
                          <Route path="/countdownstart" element={<GameStartCountDown />} />
                          <Route path="/wegame" element={<Ludo />} />
                          <Route path="/quickmatch" element={<QuickMatchScreen />} />
                          <Route path="/thestart" element={<TheGameScreen />} />
                          <Route path="/createGame" element={<CreateGame />} />
                          <Route path="/join" element={<JoinInvite />} />
                          <Route path="/help" element={<HelpScreen />} />
                          <Route path="/toolbox" element={<ToolboxScreen />} />
                          <Route
                            path="/leaderboard"
                            element={<LeaderboardScreen />}
                          />
                          <Route path="/selectdice" element={<SelectDice />} />
                          <Route
                            path="/pieceselection"
                            element={<GemSelector />}
                          />
                          <Route
                            path="/boardselection"
                            element={<BoardSelector />}
                          />
                          <Route path="/start" element={<StartGameScreen />} />
                          <Route path="/next" element={<Next />} />
                          <Route
                            path="/avatarselection"
                            element={<AvatarSelector />}
                          />
                        </Routes>
                      </GameLayout>
                    </SoundProvider>
                  </DiceProvider>
                </ColorProvider>
              </GameProvider>
              <ToastContainer
                position="bottom-right"
                limit={1}
                  toastStyle={{
                    backgroundImage: "url('/game-assets/images/lightbutton-active.svg')",
                    backgroundSize: "cover",
                    backgroundColor: "transparent",
                    color: "white",
                  }}
                closeButton={
                  <img src={toastBtn} className="w-4 h-4" alt="close-btn" />
                }
              />
            </StarknetProvider>
            <Modal />
          </ModalProvider>
        </>
      )}
    </Router>
  );
};

export default App;
