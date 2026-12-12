"use client";

import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  // Selalu pakai origin yang sedang dibuka di browser. Kalau memakai env,
  // request dari www.kevinadiwiguna.dev bisa menembak apex dan kena CORS.
  baseURL:
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
});

export const { signIn, signOut, useSession } = authClient;
