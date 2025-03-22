import React, { useState } from "react";

import GameBoard from "./GameBoard";
import BrownBoard from "./BrownBoard";

import { useDojoSDK } from "@dojoengine/sdk/react";
import { useAccount } from "@starknet-react/core";
import { toast } from "react-toastify";
import { getEvents } from "@dojoengine/utils";
import { useNavigate } from "react-router";
import { PLAYER_COLOR_CAIRO_ENUM } from "../utils/constants";
import { useGameState } from "../context/game-context";
import { useLazyQuery } from "@apollo/client";
import { QUERY_SINGLE_GAME } from "../utils/queries";
import { Game } from "../dojo/typescript/models.gen";

interface ButtonCardProps {
  text?: string;
  player1?: number;
  player2?: number;
  player3?: number;
  onChange?: (e: string) => void;
  onClick?: () => void;
  showNumberBadges?: boolean;
}

const JoinInvite: React.FC<ButtonCardProps> = ({ onChange }) => {
  const [gameId, setGameId] = useState<string | null>(null);
  const [joiningGame, setJoiningGame] = useState(false);

  const { client } = useDojoSDK();
  const { account } = useAccount();
  const { setGameOptions } = useGameState();

  const navigate = useNavigate();

  // Get game data
  const [queryGameData, { data: _ }] = useLazyQuery(QUERY_SINGLE_GAME, {
    variables: { gameId },
  });

  // Create and join game
  const joinGame = async () => {
    if (!account) {
      toast.error(
        "Account not connected. Please connect your account before creating game"
      );
      return;
    }

    if (!gameId) {
      toast.error("Please enter game code");
      return;
    }

    setJoiningGame(true);

    const gameData = await queryGameData({ variables: { gameId } });
    const game: Game = gameData?.data.starludoGameModels?.edges[0]?.node;

    const MAX_SLOT = 4;
    let emptyPlayerSlots = [];

    if (game && game.player_red.toString() == "0x0") {
      emptyPlayerSlots.push(PLAYER_COLOR_CAIRO_ENUM.RED);
    }
    if (game && game.player_blue.toString() == "0x0") {
      emptyPlayerSlots.push(PLAYER_COLOR_CAIRO_ENUM.BLUE);
    }
    if (game && game.player_green.toString() == "0x0") {
      emptyPlayerSlots.push(PLAYER_COLOR_CAIRO_ENUM.GREEN);
    }
    if (game && game.player_yellow.toString() == "0x0") {
      emptyPlayerSlots.push(PLAYER_COLOR_CAIRO_ENUM.YELLOW);
    }

    let slotOccupied = MAX_SLOT - emptyPlayerSlots.length;

    if (game && slotOccupied >= Number(game.number_of_players)) {
      toast.error("Game is full");
      return;
    }

    // Todo: Select player color at random or allow the player to decide
     const playerColor = emptyPlayerSlots[0]

    try {
      const { transaction_hash } = await client.GameActions.join(
        account,
        playerColor,
        gameId
      );
      getEvents(
        await account.waitForTransaction(transaction_hash, {
          retryInterval: 100,
        })
      );

      const tx: any = await account.getTransactionReceipt(transaction_hash);

      if (!tx.isSuccess()) {
        toast.error("Failed to join game");
        console.log(tx);
        throw new Error("Failed to join game");
      }
      setGameOptions({ gameId });
      navigate("/countdownstart");
    } catch (e: any) {
      toast.error(e);
      console.error(e);
    } finally {
      setJoiningGame(false);
    }
  };

  return (
    <GameBoard
      buttonText={joiningGame ? "JOINING..." : "JOIN"}
      onButtonClick={() => joinGame()}
      joiningGame={joiningGame}
    >
      <div className="absolute top-[40%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex gap-2 flex-col justify-center items-center text-center">
        <p className="text-[#854d15] mb-[30px] text-[16px] whitespace-nowrap font-bold">
          JOIN GAME
        </p>

        <div className="relative pb-10 h-full w-full flex justify-center items-center">
          <BrownBoard text={""}></BrownBoard>
          <input
            className="absolute text-center text-3xl w-[170px] text-[#ead3b3] placeholder-[#dfcaa9ab] m-auto bg-[#854515] outline-none border-none h-[35px]"
            placeholder="Game code"
            onChange={(e) => {
              onChange && onChange(e.target.value);
              setGameId(e.target.value);
            }}
          ></input>
        </div>
      </div>
    </GameBoard>
  );
};

export default JoinInvite;
