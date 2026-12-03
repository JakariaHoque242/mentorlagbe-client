import { createAuthClient } from "better-auth/react";
import { API_BASE_URL } from "./api";

const BETTER_AUTH_TOKEN_KEY = "ml_ba_session_token";

export function getBetterAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(BETTER_AUTH_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setBetterAuthToken(token: string | null): void {
  if (typeof window === "undefined") return;
  try {
    if (token) {
      localStorage.setItem(BETTER_AUTH_TOKEN_KEY, token);
    } else {
      localStorage.removeItem(BETTER_AUTH_TOKEN_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export const authClient = createAuthClient({
  baseURL: API_BASE_URL,
  fetchOptions: {
    credentials: "include",
    onSuccess: (ctx) => {
      const authToken = ctx.response.headers.get("set-auth-token");
      if (authToken) {
        setBetterAuthToken(authToken);
      }
    },
    auth: {
      type: "Bearer",
      token: () => getBetterAuthToken() || "",
    },
  },
});
