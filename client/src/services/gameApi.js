import { railsApi } from './railsApi'

export const gameApi = railsApi.injectEndpoints({
  endpoints: (build) => ({
    getGames: build.query({
      query: () => "games"
    }),
    getGame: build.query({
      query: (directory_name) => `games/${directory_name}`
    }),
  }),
  overrideExisting: false,
})

export const { useGetGamesQuery, useGetGameQuery } = gameApi;