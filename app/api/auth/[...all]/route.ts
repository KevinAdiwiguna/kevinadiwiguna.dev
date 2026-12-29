import { getAuth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export async function GET(req: Request) {
  const handlers = toNextJsHandler(getAuth());
  return handlers.GET(req);
}

export async function POST(req: Request) {
  const handlers = toNextJsHandler(getAuth());
  return handlers.POST(req);
}