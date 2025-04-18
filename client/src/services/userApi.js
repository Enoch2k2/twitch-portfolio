import { railsApi } from './railsApi'

export const userApi = railsApi.injectEndpoints({
  endpoints: (build) => ({
    getCurrentUser: build.query({
      query: () => "current_user"
    }),
    signup: build.mutation({
      query: (user) => {
        return {
          url: 'signup',
          method: 'POST',
          body: user,
        }
      }
    }),
    login: build.mutation({
      query: (user) => {
        return {
          url: 'login',
          method: 'POST',
          body: user,
        }
      }
    }),
  }),
  overrideExisting: false,
})

export const { useSignupMutation, useLoginMutation, useGetCurrentUserQuery } = userApi;