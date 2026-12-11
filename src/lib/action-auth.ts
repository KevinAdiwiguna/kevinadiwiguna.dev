import { getSession } from "@/lib/session";

export async function assertAdmin(): Promise<string | null> {
  const session = await getSession();
  if (!session?.user) return "You must be signed in.";
  if (session.user.role !== "admin") return "You do not have access.";
  return null;
}

export function isUniqueConstraintError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: string }).code === "P2002"
  );
}
