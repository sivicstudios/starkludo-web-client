import { DojoProvider, DojoCall } from "@dojoengine/core";
import { Account, AccountInterface, BigNumberish, CairoOption, CairoCustomEnum, ByteArray } from "starknet";
import * as models from "./models.gen";

export function setupWorld(provider: DojoProvider) {

	const build_GameActions_createNewGame_calldata = (gameMode: CairoCustomEnum, playerColor: CairoCustomEnum, numberOfPlayers: BigNumberish): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "create_new_game",
			calldata: [gameMode, playerColor, numberOfPlayers],
		};
	};

	const GameActions_createNewGame = async (snAccount: Account | AccountInterface, gameMode: CairoCustomEnum, playerColor: CairoCustomEnum, numberOfPlayers: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_GameActions_createNewGame_calldata(gameMode, playerColor, numberOfPlayers),
				"starkludo",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_createNewGameId_calldata = (): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "create_new_game_id",
			calldata: [],
		};
	};

	const GameActions_createNewGameId = async (snAccount: Account | AccountInterface) => {
		try {
			return await provider.execute(
				snAccount,
				build_GameActions_createNewGameId_calldata(),
				"starkludo",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_createNewPlayer_calldata = (username: BigNumberish, isBot: boolean): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "create_new_player",
			calldata: [username, isBot],
		};
	};

	const GameActions_createNewPlayer = async (snAccount: Account | AccountInterface, username: BigNumberish, isBot: boolean) => {
		try {
			return await provider.execute(
				snAccount,
				build_GameActions_createNewPlayer_calldata(username, isBot),
				"starkludo",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_getActiveColors_calldata = (gameId: BigNumberish): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "get_active_colors",
			calldata: [gameId],
		};
	};

	const GameActions_getActiveColors = async (gameId: BigNumberish) => {
		try {
			return await provider.call("starkludo", build_GameActions_getActiveColors_calldata(gameId));
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_getAddressFromUsername_calldata = (username: BigNumberish): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "get_address_from_username",
			calldata: [username],
		};
	};

	const GameActions_getAddressFromUsername = async (username: BigNumberish) => {
		try {
			return await provider.call("starkludo", build_GameActions_getAddressFromUsername_calldata(username));
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_getCurrentGameId_calldata = (): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "get_current_game_id",
			calldata: [],
		};
	};

	const GameActions_getCurrentGameId = async () => {
		try {
			return await provider.call("starkludo", build_GameActions_getCurrentGameId_calldata());
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_getNextColor_calldata = (currentColor: BigNumberish, isChance: boolean, gameId: BigNumberish): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "get_next_color",
			calldata: [currentColor, isChance, gameId],
		};
	};

	const GameActions_getNextColor = async (snAccount: Account | AccountInterface, currentColor: BigNumberish, isChance: boolean, gameId: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_GameActions_getNextColor_calldata(currentColor, isChance, gameId),
				"starkludo",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_getUsernameFromAddress_calldata = (address: string): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "get_username_from_address",
			calldata: [address],
		};
	};

	const GameActions_getUsernameFromAddress = async (address: string) => {
		try {
			return await provider.call("starkludo", build_GameActions_getUsernameFromAddress_calldata(address));
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_join_calldata = (playerColor: CairoCustomEnum, gameId: BigNumberish): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "join",
			calldata: [playerColor, gameId],
		};
	};

	const GameActions_join = async (snAccount: Account | AccountInterface, playerColor: CairoCustomEnum, gameId: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_GameActions_join_calldata(playerColor, gameId),
				"starkludo",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_move_calldata = (pos: BigNumberish, gameId: BigNumberish): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "move",
			calldata: [pos, gameId],
		};
	};

	const GameActions_move = async (snAccount: Account | AccountInterface, pos: BigNumberish, gameId: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_GameActions_move_calldata(pos, gameId),
				"starkludo",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_moveDeducer_calldata = (val: BigNumberish, diceThrow: BigNumberish): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "move_deducer",
			calldata: [val, diceThrow],
		};
	};

	const GameActions_moveDeducer = async (snAccount: Account | AccountInterface, val: BigNumberish, diceThrow: BigNumberish) => {
		try {
			return await provider.execute(
				snAccount,
				build_GameActions_moveDeducer_calldata(val, diceThrow),
				"starkludo",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};

	const build_GameActions_roll_calldata = (): DojoCall => {
		return {
			contractName: "GameActions",
			entrypoint: "roll",
			calldata: [],
		};
	};

	const GameActions_roll = async (snAccount: Account | AccountInterface) => {
		try {
			return await provider.execute(
				snAccount,
				build_GameActions_roll_calldata(),
				"starkludo",
			);
		} catch (error) {
			console.error(error);
			throw error;
		}
	};



	return {
		GameActions: {
			createNewGame: GameActions_createNewGame,
			buildCreateNewGameCalldata: build_GameActions_createNewGame_calldata,
			createNewGameId: GameActions_createNewGameId,
			buildCreateNewGameIdCalldata: build_GameActions_createNewGameId_calldata,
			createNewPlayer: GameActions_createNewPlayer,
			buildCreateNewPlayerCalldata: build_GameActions_createNewPlayer_calldata,
			getActiveColors: GameActions_getActiveColors,
			buildGetActiveColorsCalldata: build_GameActions_getActiveColors_calldata,
			getAddressFromUsername: GameActions_getAddressFromUsername,
			buildGetAddressFromUsernameCalldata: build_GameActions_getAddressFromUsername_calldata,
			getCurrentGameId: GameActions_getCurrentGameId,
			buildGetCurrentGameIdCalldata: build_GameActions_getCurrentGameId_calldata,
			getNextColor: GameActions_getNextColor,
			buildGetNextColorCalldata: build_GameActions_getNextColor_calldata,
			getUsernameFromAddress: GameActions_getUsernameFromAddress,
			buildGetUsernameFromAddressCalldata: build_GameActions_getUsernameFromAddress_calldata,
			join: GameActions_join,
			buildJoinCalldata: build_GameActions_join_calldata,
			move: GameActions_move,
			buildMoveCalldata: build_GameActions_move_calldata,
			moveDeducer: GameActions_moveDeducer,
			buildMoveDeducerCalldata: build_GameActions_moveDeducer_calldata,
			roll: GameActions_roll,
			buildRollCalldata: build_GameActions_roll_calldata,
		},
	};
}