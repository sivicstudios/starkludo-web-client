import { gql } from "@apollo/client";

export const QUERY_USERNAME_FROM_ADDRESS = gql`
  query starludoPlayerModels($owner: felt252) {
    starludoPlayerModels(where: { owner: $owner }) {
      edges {
        node {
          username
        }
      }
    }
  }
`;

export const QUERY_SINGLE_GAME = gql`
  query starludoGameModels($gameId: felt252) {
    starludoGameModels(where: { id: $gameId }) {
      edges {
        node {
          id
          created_by
          is_initialised
          status
          mode
          player_green
          player_yellow
          player_blue
          player_red
          winner_1
          winner_2
          winner_3
          next_player
          number_of_players
          rolls_count
          rolls_times
          dice_face
          player_chance
          has_thrown_dice
          game_condition
          r0
          r1
          r2
          r3
          g0
          g1
          g2
          g3
          y0
          y1
          y2
          y3
          b0
          b1
          b2
          b3
        }
      }
    }
  }
`;
