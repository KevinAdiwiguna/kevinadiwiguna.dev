import { headers } from "next/headers";
import { getAuth } from "@/lib/auth";

export async function getSession() {
  try {
    return await getAuth().api.getSession({ headers: await headers() });
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const session = await getSession();
  if (!session || (session.user as { role?: string }).role !== "admin") {
    return null;
  }
  return session;
}