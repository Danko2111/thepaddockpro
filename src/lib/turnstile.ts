// Server only: imported by the quote server action, never by client code
import { site } from "@/config/site";
import { QUOTE_ACTION } from "./quote-schema";

const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

type Siteverify = {
  success: boolean;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
};

/**
 * Hostnames a token may have been issued on. TURNSTILE_HOSTNAMES overrides
 * (comma-separated, e.g. "localhost,127.0.0.1" in .env.local); otherwise the
 * production domain from site.url, with and without www. Localhost is never
 * accepted unless it is listed explicitly.
 */
function allowedHostnames() {
  const fromEnv = process.env.TURNSTILE_HOSTNAMES?.split(",")
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);
  if (fromEnv?.length) return fromEnv;
  const host = new URL(site.url).hostname.replace(/^www\./, "");
  return [host, `www.${host}`];
}

export type TurnstileResult = { ok: true } | { ok: false; reason: "missing" | "failed" | "unavailable" };

/**
 * Verifies a Turnstile token with Cloudflare. Tokens are single-use and
 * expire after five minutes, so this runs once per submission, and the form
 * resets its widget after any error so a retry gets a fresh token.
 *
 * Accepts only when Cloudflare says success, the token was issued for the
 * quote action, and on one of our hostnames.
 */
export async function verifyTurnstile(token: string, remoteip?: string): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET;
  if (!secret) {
    console.error("TURNSTILE_SECRET is not set; refusing the quote request.");
    return { ok: false, reason: "unavailable" };
  }
  if (!token) return { ok: false, reason: "missing" };
  // Real tokens are well under this; anything longer isn't worth a round trip
  if (token.length > 2048) return { ok: false, reason: "failed" };

  const body = new URLSearchParams({ secret, response: token });
  if (remoteip && remoteip !== "unknown") body.set("remoteip", remoteip);

  let result: Siteverify;
  try {
    const res = await fetch(SITEVERIFY, {
      method: "POST",
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`siteverify responded ${res.status}`);
    result = (await res.json()) as Siteverify;
  } catch (err) {
    console.error("Turnstile siteverify request failed:", err);
    return { ok: false, reason: "unavailable" };
  }

  if (!result.success) {
    console.warn("Turnstile rejected a token:", result["error-codes"]);
    return { ok: false, reason: "failed" };
  }
  if (result.action !== QUOTE_ACTION) {
    console.warn("Turnstile token was for another action:", result.action);
    return { ok: false, reason: "failed" };
  }
  if (!result.hostname || !allowedHostnames().includes(result.hostname.toLowerCase())) {
    console.warn("Turnstile token came from an unexpected hostname:", result.hostname);
    return { ok: false, reason: "failed" };
  }
  return { ok: true };
}
