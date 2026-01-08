import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { ACCESS_TOKEN_KEY, API_BASE_URL } from "@/app/components/data/tokens";
import { getCookie, removeCookie, setCookie } from "@/app/utils/cookies";

const fetchQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  prepareHeaders: (headers) => {
    const token = getCookie(ACCESS_TOKEN_KEY);
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
  //   credentials: "include",
  credentials: "omit", // or "same-origin"credentials: "omit", // or "same-origin"
});

export const baseQuery = async (args, api, extraOptions) => {
  let result = await fetchQuery(args, api, extraOptions);

  // If token is expired (Status 498)
  if (result?.error?.status === 498) {
    try {
      const response = await fetch(API_BASE_URL + "auth/refresh/tokens", {
        method: "POST",
        credentials: "include",
      });
      const data = await response.json();

      if (data?.success) {
        removeCookie(ACCESS_TOKEN_KEY);
        // Store new token without 'Bearer ' prefix
        const newToken = data?.Token.replace("Bearer ", "");
        setCookie(ACCESS_TOKEN_KEY, newToken);

        // Retry the original request
        result = await fetchQuery(args, api, extraOptions);
      } else {
        // Handle refresh failure (e.g., redirect to login)
        removeCookie(ACCESS_TOKEN_KEY);
      }
    } catch (error) {
      console.error("Token refresh failed:", error);
    }
  }
  return result;
};
