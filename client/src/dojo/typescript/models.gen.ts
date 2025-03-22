import type { SchemaType as ISchemaType } from "@dojoengine/sdk";

import { CairoCustomEnum, BigNumberish } from 'starknet';

// Type definition for `starludo::models::game::Game` struct
export interface Game {
	id: BigNumberish;
	created_by: BigNumberish;
	is_initialised: boolean;
	status: GameStatusEnum;
	mode: GameModeEnum;
	ready_to_start: boolean;
	player_green: BigNumberish;
	player_yellow: BigNumberish;
	player_blue: BigNumberish;
	player_red: BigNumberish;
	winner_1: BigNumberish;
	winner_2: BigNumberish;
	winner_3: BigNumberish;
	next_player: BigNumberish;
	number_of_players: BigNumberish;
	rolls_count: BigNumberish;
	rolls_times: BigNumberish;
	dice_face: BigNumberish;
	player_chance: string;
	has_thrown_dice: boolean;
	game_condition: Array<BigNumberish>;
	r0: BigNumberish;
	r1: BigNumberish;
	r2: BigNumberish;
	r3: BigNumberish;
	g0: BigNumberish;
	g1: BigNumberish;
	g2: BigNumberish;
	g3: BigNumberish;
	y0: BigNumberish;
	y1: BigNumberish;
	y2: BigNumberish;
	y3: BigNumberish;
	b0: BigNumberish;
	b1: BigNumberish;
	b2: BigNumberish;
	b3: BigNumberish;
}

// Type definition for `starludo::models::game::GameCounter` struct
export interface GameCounter {
	id: BigNumberish;
	current_val: BigNumberish;
}

// Type definition for `starludo::models::game::GameCounterValue` struct
export interface GameCounterValue {
	current_val: BigNumberish;
}

// Type definition for `starludo::models::game::GameValue` struct
export interface GameValue {
	created_by: BigNumberish;
	is_initialised: boolean;
	status: GameStatusEnum;
	mode: GameModeEnum;
	ready_to_start: boolean;
	player_green: BigNumberish;
	player_yellow: BigNumberish;
	player_blue: BigNumberish;
	player_red: BigNumberish;
	winner_1: BigNumberish;
	winner_2: BigNumberish;
	winner_3: BigNumberish;
	next_player: BigNumberish;
	number_of_players: BigNumberish;
	rolls_count: BigNumberish;
	rolls_times: BigNumberish;
	dice_face: BigNumberish;
	player_chance: string;
	has_thrown_dice: boolean;
	game_condition: Array<BigNumberish>;
	r0: BigNumberish;
	r1: BigNumberish;
	r2: BigNumberish;
	r3: BigNumberish;
	g0: BigNumberish;
	g1: BigNumberish;
	g2: BigNumberish;
	g3: BigNumberish;
	y0: BigNumberish;
	y1: BigNumberish;
	y2: BigNumberish;
	y3: BigNumberish;
	b0: BigNumberish;
	b1: BigNumberish;
	b2: BigNumberish;
	b3: BigNumberish;
}

// Type definition for `starludo::models::player::AddressToUsername` struct
export interface AddressToUsername {
	address: string;
	username: BigNumberish;
}

// Type definition for `starludo::models::player::AddressToUsernameValue` struct
export interface AddressToUsernameValue {
	username: BigNumberish;
}

// Type definition for `starludo::models::player::Player` struct
export interface Player {
	username: BigNumberish;
	owner: string;
	is_bot: boolean;
	total_games_played: BigNumberish;
	total_games_completed: BigNumberish;
	total_games_won: BigNumberish;
}

// Type definition for `starludo::models::player::PlayerValue` struct
export interface PlayerValue {
	owner: string;
	is_bot: boolean;
	total_games_played: BigNumberish;
	total_games_completed: BigNumberish;
	total_games_won: BigNumberish;
}

// Type definition for `starludo::models::player::UsernameToAddress` struct
export interface UsernameToAddress {
	username: BigNumberish;
	address: string;
}

// Type definition for `starludo::models::player::UsernameToAddressValue` struct
export interface UsernameToAddressValue {
	address: string;
}

// Type definition for `starludo::systems::game_actions::GameActions::GameCreated` struct
export interface GameCreated {
	game_id: BigNumberish;
	timestamp: BigNumberish;
}

// Type definition for `starludo::systems::game_actions::GameActions::GameCreatedValue` struct
export interface GameCreatedValue {
	timestamp: BigNumberish;
}

// Type definition for `starludo::systems::game_actions::GameActions::GameStarted` struct
export interface GameStarted {
	game_id: BigNumberish;
	timestamp: BigNumberish;
}

// Type definition for `starludo::systems::game_actions::GameActions::GameStartedValue` struct
export interface GameStartedValue {
	timestamp: BigNumberish;
}

// Type definition for `starludo::systems::game_actions::GameActions::Moved` struct
export interface Moved {
	game_id: BigNumberish;
	timestamp: BigNumberish;
}

// Type definition for `starludo::systems::game_actions::GameActions::MovedValue` struct
export interface MovedValue {
	timestamp: BigNumberish;
}

// Type definition for `starludo::systems::game_actions::GameActions::PlayerCreated` struct
export interface PlayerCreated {
	username: BigNumberish;
	owner: string;
	timestamp: BigNumberish;
}

// Type definition for `starludo::systems::game_actions::GameActions::PlayerCreatedValue` struct
export interface PlayerCreatedValue {
	timestamp: BigNumberish;
}

// Type definition for `starludo::systems::game_actions::GameActions::PlayerJoined` struct
export interface PlayerJoined {
	game_id: BigNumberish;
	username: BigNumberish;
	timestamp: BigNumberish;
}

// Type definition for `starludo::systems::game_actions::GameActions::PlayerJoinedValue` struct
export interface PlayerJoinedValue {
	timestamp: BigNumberish;
}

// Type definition for `starludo::models::game::GameMode` enum
export type GameMode = {
	SinglePlayer: string;
	MultiPlayer: string;
}
export type GameModeEnum = CairoCustomEnum;

// Type definition for `starludo::models::game::GameStatus` enum
export type GameStatus = {
	Pending: string;
	Ongoing: string;
	Ended: string;
}
export type GameStatusEnum = CairoCustomEnum;

export interface SchemaType extends ISchemaType {
	starludo: {
		Game: Game,
		GameCounter: GameCounter,
		GameCounterValue: GameCounterValue,
		GameValue: GameValue,
		AddressToUsername: AddressToUsername,
		AddressToUsernameValue: AddressToUsernameValue,
		Player: Player,
		PlayerValue: PlayerValue,
		UsernameToAddress: UsernameToAddress,
		UsernameToAddressValue: UsernameToAddressValue,
		GameCreated: GameCreated,
		GameCreatedValue: GameCreatedValue,
		GameStarted: GameStarted,
		GameStartedValue: GameStartedValue,
		Moved: Moved,
		MovedValue: MovedValue,
		PlayerCreated: PlayerCreated,
		PlayerCreatedValue: PlayerCreatedValue,
		PlayerJoined: PlayerJoined,
		PlayerJoinedValue: PlayerJoinedValue,
	},
}
export const schema: SchemaType = {
	starludo: {
		Game: {
			id: 0,
			created_by: 0,
			is_initialised: false,
		status: new CairoCustomEnum({ 
					Pending: "",
				Ongoing: undefined,
				Ended: undefined, }),
		mode: new CairoCustomEnum({ 
					SinglePlayer: "",
				MultiPlayer: undefined, }),
			ready_to_start: false,
			player_green: 0,
			player_yellow: 0,
			player_blue: 0,
			player_red: 0,
			winner_1: 0,
			winner_2: 0,
			winner_3: 0,
			next_player: 0,
			number_of_players: 0,
		rolls_count: 0,
		rolls_times: 0,
			dice_face: 0,
			player_chance: "",
			has_thrown_dice: false,
			game_condition: [0],
			r0: 0,
			r1: 0,
			r2: 0,
			r3: 0,
			g0: 0,
			g1: 0,
			g2: 0,
			g3: 0,
			y0: 0,
			y1: 0,
			y2: 0,
			y3: 0,
			b0: 0,
			b1: 0,
			b2: 0,
			b3: 0,
		},
		GameCounter: {
			id: 0,
			current_val: 0,
		},
		GameCounterValue: {
			current_val: 0,
		},
		GameValue: {
			created_by: 0,
			is_initialised: false,
		status: new CairoCustomEnum({ 
					Pending: "",
				Ongoing: undefined,
				Ended: undefined, }),
		mode: new CairoCustomEnum({ 
					SinglePlayer: "",
				MultiPlayer: undefined, }),
			ready_to_start: false,
			player_green: 0,
			player_yellow: 0,
			player_blue: 0,
			player_red: 0,
			winner_1: 0,
			winner_2: 0,
			winner_3: 0,
			next_player: 0,
			number_of_players: 0,
		rolls_count: 0,
		rolls_times: 0,
			dice_face: 0,
			player_chance: "",
			has_thrown_dice: false,
			game_condition: [0],
			r0: 0,
			r1: 0,
			r2: 0,
			r3: 0,
			g0: 0,
			g1: 0,
			g2: 0,
			g3: 0,
			y0: 0,
			y1: 0,
			y2: 0,
			y3: 0,
			b0: 0,
			b1: 0,
			b2: 0,
			b3: 0,
		},
		AddressToUsername: {
			address: "",
			username: 0,
		},
		AddressToUsernameValue: {
			username: 0,
		},
		Player: {
			username: 0,
			owner: "",
			is_bot: false,
		total_games_played: 0,
		total_games_completed: 0,
		total_games_won: 0,
		},
		PlayerValue: {
			owner: "",
			is_bot: false,
		total_games_played: 0,
		total_games_completed: 0,
		total_games_won: 0,
		},
		UsernameToAddress: {
			username: 0,
			address: "",
		},
		UsernameToAddressValue: {
			address: "",
		},
		GameCreated: {
			game_id: 0,
			timestamp: 0,
		},
		GameCreatedValue: {
			timestamp: 0,
		},
		GameStarted: {
			game_id: 0,
			timestamp: 0,
		},
		GameStartedValue: {
			timestamp: 0,
		},
		Moved: {
			game_id: 0,
			timestamp: 0,
		},
		MovedValue: {
			timestamp: 0,
		},
		PlayerCreated: {
			username: 0,
			owner: "",
			timestamp: 0,
		},
		PlayerCreatedValue: {
			timestamp: 0,
		},
		PlayerJoined: {
			game_id: 0,
			username: 0,
			timestamp: 0,
		},
		PlayerJoinedValue: {
			timestamp: 0,
		},
	},
};
export enum ModelsMapping {
	Game = 'starludo-Game',
	GameCounter = 'starludo-GameCounter',
	GameCounterValue = 'starludo-GameCounterValue',
	GameMode = 'starludo-GameMode',
	GameStatus = 'starludo-GameStatus',
	GameValue = 'starludo-GameValue',
	AddressToUsername = 'starludo-AddressToUsername',
	AddressToUsernameValue = 'starludo-AddressToUsernameValue',
	Player = 'starludo-Player',
	PlayerValue = 'starludo-PlayerValue',
	UsernameToAddress = 'starludo-UsernameToAddress',
	UsernameToAddressValue = 'starludo-UsernameToAddressValue',
	GameCreated = 'starludo-GameCreated',
	GameCreatedValue = 'starludo-GameCreatedValue',
	GameStarted = 'starludo-GameStarted',
	GameStartedValue = 'starludo-GameStartedValue',
	Moved = 'starludo-Moved',
	MovedValue = 'starludo-MovedValue',
	PlayerCreated = 'starludo-PlayerCreated',
	PlayerCreatedValue = 'starludo-PlayerCreatedValue',
	PlayerJoined = 'starludo-PlayerJoined',
	PlayerJoinedValue = 'starludo-PlayerJoinedValue',
}