import React, { useState } from "react";
import BrownBoard from "../components/BrownBoard";
import NumberBadge from "./NumberBadge";
import two from "../assets/images/circle_one.svg";
import three from "../assets/images/circle_two.svg";
import four from "../assets/images/circle_three.svg";
import next from "../assets/images/arrow_icon.svg";
import blue from "../assets/images/blue-piece.svg";
import yellow from "../assets/images/yellow-piece.svg";
import red from "../assets/images/red-piece.svg";
import green from "../assets/images/green-piece.svg";
import CreateGameBoard from "./CreateGameBoard";
import Piece from "./Piece";
import {
  GAME_MODE_CAIRO_ENUM,
  PLAYER_COLOR_CAIRO_ENUM,
} from "../utils/constants";
import { useAccount } from "@starknet-react/core";
import { useDojoSDK } from "@dojoengine/sdk/react";
import { getEvents } from "@dojoengine/utils";
import { toast } from "react-toastify";
import { useGameState } from "../context/game-context";
import { useNavigate } from "react-router";
import { PlayerColorType } from "../types";
import { GameModeType } from "../types";

interface CreateGameProps {
  text?: string;
  player1?: number;
  player2?: number;
  player3?: number;
  onClick?: () => void;
  showNumberBadges?: boolean;
}

const CreateGame: React.FC<CreateGameProps> = () => {
  const [playerColor, setPlayerColor] = useState<PlayerColorType | null>(null);
  const [gameMode, _] = useState<GameModeType>(
    GAME_MODE_CAIRO_ENUM.MULTI_PLAYER
  );
  const [numberOfPlayers, setNumberOfPlayers] = useState<number | null>(null);
  const [gameCode, setGameCode] = useState<string | null>(null);
  const [creatingNewGame, setCreatingNewGame] = useState<boolean>(false);

  const { client } = useDojoSDK();
  const { account } = useAccount();
  const { setGameOptions } = useGameState();

  const navigate = useNavigate();

  // Create game
  const createGame = async () => {
    if (!account) {
      toast.error(
        "Account not connected. Please connect your account before creating game"
      );
      return;
    }

    if (!numberOfPlayers) {
      toast.error("Number of players not selected");
      return;
    }

    if (!playerColor) {
      toast.error("Player color not selected");
      return;
    }

    try {
      setCreatingNewGame(true);

      const { transaction_hash } = await client.GameActions.createNewGame(
        account,
        gameMode,
        playerColor,
        numberOfPlayers
      );
      getEvents(
        await account.waitForTransaction(transaction_hash, {
          retryInterval: 100,
        })
      );

      const tx: any = await account.getTransactionReceipt(transaction_hash);

      if (!tx.isSuccess()) {
        toast.error("Failed to create new game");
        throw new Error("Failed to create new game");
      }

      const gameId = tx.events[0].data[3];

      setGameOptions({ gameId });
      setGameCode(gameId);
      navigate("/countdownstart")
      return gameId;
    } catch (e: any) {
      toast.error(e);
      console.error(e);
    } finally {
      setCreatingNewGame(false);
    }
  };

  return (
    <CreateGameBoard
      onButtonClick={() => createGame()}
      creatingGame={creatingNewGame}
    >
      <div className=" w-full h-screen m-auto flex flex-col justify-center items-center">
        <p className="text-[#854d15] text-[16px] text-center whitespace-nowrap font-bold">
          <>
            <br />
            NUMBER OF PLAYERS & <br />
            HOUSE COLOR
          </>
        </p>

        <div
          className="flex cursor-pointer space-x-1 justify-center pb-8 mb-6 items-center"
        >
          <div
            onClick={() => {
              setNumberOfPlayers(2);
            }}
            className={`p ${
              numberOfPlayers == 2
                ? "border border-solid border-brown-600 rounded"
                : ""
            }`}
          >
            <NumberBadge image={two} number={2} />
          </div>
          <div
            onClick={() => {
              setNumberOfPlayers(3);
            }}
            className={`p ${
              numberOfPlayers == 3
                ? "border border-solid border-brown-600 rounded"
                : ""
            }`}
          >
            <NumberBadge image={three} number={3} />
          </div>
          <div
            onClick={() => {
              setNumberOfPlayers(4);
            }}
            className={`p ${
              numberOfPlayers == 4
                ? "border border-solid border-brown-600 rounded"
                : ""
            }`}
          >
            <NumberBadge image={four} number={4} />
          </div>
        </div>
        <div
          className="mx-20 flex justify-center mb-6 cursor-pointer items-center"
        >
          <div
            onClick={() => {
              setPlayerColor(PLAYER_COLOR_CAIRO_ENUM.BLUE);
            }}
            className={`p ${
              playerColor == PLAYER_COLOR_CAIRO_ENUM.BLUE
                ? "border border-solid border-brown-600 rounded"
                : ""
            }`}
          >
            <Piece image={blue} className="w-[35px] h-[35px]" />
          </div>
          <div
            onClick={() => {
              setPlayerColor(PLAYER_COLOR_CAIRO_ENUM.RED);
            }}
            className={`p ${
              playerColor == PLAYER_COLOR_CAIRO_ENUM.RED
                ? "border border-solid border-brown-600 rounded"
                : ""
            }`}
          >
            <Piece image={red} className="w-[35px] h-[35px]" />
          </div>
          <div
            onClick={() => {
              setPlayerColor(PLAYER_COLOR_CAIRO_ENUM.YELLOW);
            }}
            className={`p ${
              playerColor == PLAYER_COLOR_CAIRO_ENUM.YELLOW
                ? "border border-solid border-brown-600 rounded"
                : ""
            }`}
          >
            <Piece image={yellow} className="w-[35px] h-[35px]" />
          </div>
          <div
            onClick={() => {
              setPlayerColor(PLAYER_COLOR_CAIRO_ENUM.GREEN);
            }}
            className={`p ${
              playerColor == PLAYER_COLOR_CAIRO_ENUM.GREEN
                ? "border border-solid border-brown-600 rounded"
                : ""
            }`}
          >
            <Piece image={green} className="w-[35px] h-[35px]" />
          </div>
        </div>
        <p className="transition-all duration-300 ease-in-out transform hover:scale-105 hover:brightness-110 text-[#854d15] text-[16px] text-center whitespace-nowrap font-bold underline">
          {creatingNewGame ? "Creating game..." : null}
        </p>
      </div>
    </CreateGameBoard>
  );
};

export default CreateGame;
