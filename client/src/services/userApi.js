import { railsApi } from './railsApi'

export const userApi = railsApi.injectEndpoints({
  endpoints: (build) => ({
    signup: build.mutation({
      query: (user) => {
        return {
          url: 'signup',
          method: 'POST',
          body: user,
        }
      }
    }),
  }),
  overrideExisting: false,
})

export const { useSignupMutation } = userApi;