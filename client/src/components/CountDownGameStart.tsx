/* eslint-disable @typescript-eslint/no-empty-interface */
import React, { useEffect, useState } from "react";
import CreateGameBoard from "./CreateGameBoard";
import { useGameState } from "../context/game-context";
import CountdownTimer from "./CountDownTimer";
import { useNavigate } from "react-router-dom";
import BrownBoard from "./BrownBoard";
import { useLazyQuery, useSubscription } from "@apollo/client";
import { QUERY_SINGLE_GAME } from "../utils/queries";
import { Game, ModelsMapping } from "../dojo/typescript/models.gen";
import { shortString } from "starknet";
import {
  getEmittedEventKeys,
  getEmittedEventModel,
  getModelFromModelMapping,
} from "../utils/helpers";
import { EVENT_MESSAGE_UPDATED_SUBSCRIPTION } from "../utils/subscriptions";
import { toast } from "react-toastify";

interface GameStartCountDownProps {}

const GameStartCountDown: React.FC<GameStartCountDownProps> = () => {
  const [count, setCount] = useState(false);
  const { options } = useGameState();

  const navigate = useNavigate();

  const gameId = options.gameId;
  const playerUsername = options.playerUsername; // use this to show (you) in front of player's username

  // Get game data
  const [queryGameData, { data: gameData }] = useLazyQuery(QUERY_SINGLE_GAME, {
    variables: { gameId },
  });

  const { data } = useSubscription(EVENT_MESSAGE_UPDATED_SUBSCRIPTION);
  const eventEmitted = getEmittedEventModel(data);
  const eventEmitted1 = getEmittedEventModel(data, "1");
  const emittedEventKeys = getEmittedEventKeys(data);

  const game: Game = gameData?.starludoGameModels?.edges[0]?.node;

  useEffect(() => {
    if (gameId) {
      queryGameData();
    }
  }, [gameId]);

  useEffect(() => {
    if (
      eventEmitted == getModelFromModelMapping(ModelsMapping.PlayerJoined) &&
      emittedEventKeys[0] == gameId
    ) {
      queryGameData();
      //   toast.info("New player joined the game") // todo: use player username instead. e.g "ibs joined the game"
    }

    if (
      eventEmitted1 == getModelFromModelMapping(ModelsMapping.GameStarted) &&
      emittedEventKeys[0] == gameId
    ) {
      queryGameData();
      setCount(true);
      toast.info("Game about to start");
    }
  }, [eventEmitted1, eventEmitted, emittedEventKeys]);

  return (
    <CreateGameBoard button={false}>
      <div className=" w-full h-fit m-auto flex flex-col justify-center items-center">
        <p className="text-[#854d15] text-[16px] text-center whitespace-nowrap font-bold">
          <p>COPY GAME CODE!</p>
        </p>
        <div className="w-full flex-col gap-2 item-center flex justify-center">
          <BrownBoard text={gameId ?? "-"} />
        </div>
        <p className="text-[#854d15] text-[16px] text-center whitespace-nowrap font-bold">
          PLAYER LIST
        </p>
        <img
          className="my-2"
          src="/game-assets/images/squiggly-border.svg"
          alt="border"
        />
        <>
          {game && game?.player_red.toString() != "0x0" && (
            <div className="flex justify-between w-[80%]">
              <p className="text-[#854d15] mb-2 text-[16px] whitespace-nowrap font-bold">
                {shortString.decodeShortString(
                  game?.player_red.toString() ?? ""
                )}
              </p>
              <img src={`/game-assets/images/red-tile.svg`} alt="tile" />
            </div>
          )}
          {game && game?.player_blue.toString() != "0x0" && (
            <div className="flex justify-between w-[80%]">
              <p className="text-[#854d15] mb-2 text-[16px] whitespace-nowrap font-bold">
                {shortString.decodeShortString(
                  game?.player_blue.toString() ?? ""
                )}
              </p>
              <img src={`/game-assets/images/blue-tile.svg`} alt="tile" />
            </div>
          )}
          {game && game?.player_green.toString() != "0x0" && (
            <div className="flex justify-between w-[80%]">
              <p className="text-[#854d15] mb-2 text-[16px] whitespace-nowrap font-bold">
                {shortString.decodeShortString(
                  game?.player_green.toString() ?? ""
                )}
              </p>
              <img src={`/game-assets/images/green-tile.svg`} alt="tile" />
            </div>
          )}
          {game && game?.player_yellow.toString() != "0x0" && (
            <div className="flex justify-between w-[80%]">
              <p className="text-[#854d15] mb-2 text-[16px] whitespace-nowrap font-bold">
                {shortString.decodeShortString(
                  game?.player_yellow.toString() ?? ""
                )}
              </p>
              <img src={`/game-assets/images/yellow-tile.svg`} alt="tile" />
            </div>
          )}
        </>
        <img
          className=" my-2"
          src="/game-assets/images/squiggly-border.svg"
          alt="border"
        />
        <p className="text-[#854d15] mb-2 text-[16px] text-center whitespace-nowrap font-bold uppercase">
          Game will start in
        </p>
        <CountdownTimer
          className="text-[#854d15] text-[50px] text-center whitespace-nowrap font-extrabold uppercase"
          onComplete={() => navigate("/wegame")}
          duration={10}
          count={count}
        />
      </div>
    </CreateGameBoard>
  );
};

export default GameStartCountDown;
