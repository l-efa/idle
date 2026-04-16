import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { LoginFormData } from "../types/user";

interface RegisterRequest {
  token: string;
  username: string;
}

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3001/auth",
    credentials: "include", // important if using cookies
  }),
  endpoints: (builder) => ({
    login: builder.mutation<void, LoginFormData>({
      query: (body) => ({
        url: "/login",
        method: "POST",
        body,
      }),
    }),
    authTest: builder.query<any, void>({
      query: () => "/test",
    }),
    registerUser: builder.mutation<
      { registerResponse: string },
      RegisterRequest
    >({
      query: ({ username, token }) => ({
        url: "/register",
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: {
          username,
        },
      }),
    }),
    isUserAvailable: builder.mutation<
      { available: boolean },
      { username: string }
    >({
      query: ({ username }) => ({
        url: "/usercheck",
        method: "POST",
        body: {
          username,
        },
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterUserMutation,
  useLazyAuthTestQuery,
  useIsUserAvailableMutation,
} = authApi;
