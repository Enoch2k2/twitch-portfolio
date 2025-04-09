// Need to use the React-specific entry point to import createApi
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Define a service using a base URL and expected endpoints
export const railsApi = createApi({
  reducerPath: 'railsApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api/' }),
  endpoints: (builder) => ({
    getWelcomeMessage: builder.query({
      query: () => `welcome`,
    }),
  }),
})

export const { useGetWelcomeMessageQuery } = railsApi