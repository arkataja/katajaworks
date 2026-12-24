import { env } from "cloudflare:workers";
import { z } from "zod";
import type { Strings } from "../i18n";

/** The contact form's fields, with the error texts in the visitor's language. */
export const contactInput = (f: Strings["form"]) =>
  z.object({
    name: z.string().trim().min(1, f.nameError).max(100, f.nameError),
    email: z.string().trim().max(200, f.emailError).pipe(z.email(f.emailError)),
    message: z.string().trim().min(1, f.messageError).max(5000, f.tooLong),
  });
export type ContactInput = z.infer<ReturnType<typeof contactInput>>;

/** Converts zod errors to { field: "message" }. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) out[String(issue.path[0] ?? "_")] ??= issue.message;
  return out;
}

/**
 * Whether this visitor may send now: CONTACT_LIMIT in wrangler.jsonc (3 a minute per IP).
 * Cloudflare keeps the count; nothing is stored here.
 */
export async function allowContactMessage(ip: string): Promise<boolean> {
  const { success } = await env.CONTACT_LIMIT.limit({ key: ip });
  return success;
}
