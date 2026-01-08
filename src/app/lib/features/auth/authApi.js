import { apiSlice } from "../api/apiSlice";

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
    }),
    getProfile: builder.query({
      query: () => "/auth/profile",
      providesTags: ["User"],
    }),
  }),
  overrideExisting: false, // Good practice for Hot Module Replacement
});

// Export hooks from the feature file
export const { useLoginMutation, useGetProfileQuery } = authApi;
