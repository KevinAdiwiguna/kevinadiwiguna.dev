"use client";

import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  // Di dev selalu pakai origin yang sedang dibuka supaya login lokal tidak
  // menembak domain produksi. Di production pakai URL yang dikonfigurasi.
  baseURL:
    process.env.NODE_ENV === "production"
      ? process.env.NEXT_PUBLIC_BETTER_AUTH_URL
      : typeof window !== "undefined"
        ? window.location.origin
        : process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
});

export const { signIn, signOut, useSession } = authClient;
