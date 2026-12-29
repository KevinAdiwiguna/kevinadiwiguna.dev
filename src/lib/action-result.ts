import type { ZodError } from "zod";

export type FieldErrors = Record<string, string[]>;

export type ActionResult<T = undefined> =
  | {
      success: true;
      data: T;
      error: null;
      fieldErrors: null;
    }
  | {
      success: false;
      data: null;
      error: string;
      fieldErrors: FieldErrors | null;
    };

export function ok<T>(data: T): ActionResult<T> {
  return { success: true, data, error: null, fieldErrors: null };
}

export function fail<T = never>(
  error: string,
  fieldErrors: FieldErrors | null = null,
): ActionResult<T> {
  return { success: false, data: null, error, fieldErrors };
}

export function fromZodError<T = never>(error: ZodError): ActionResult<T> {
  const fieldErrors: FieldErrors = {};

  for (const issue of error.issues) {
    const key = issue.path.map(String).join(".") || "form";
    const messages = fieldErrors[key] ?? [];
    messages.push(issue.message);
    fieldErrors[key] = messages;
  }

  return fail("Please check the highlighted fields.", fieldErrors);
}

export function firstZodMessage(error: ZodError): string {
  return error.issues[0]?.message ?? "Invalid input.";
}
