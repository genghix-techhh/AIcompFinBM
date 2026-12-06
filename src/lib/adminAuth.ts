import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "aicompfinbm_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function getAdminConfig() {
  const email = process.env.ADMIN_EMAIL ?? "admin@AIcompFinBM.com";
  const password = process.env.ADMIN_PASSWORD ?? "";
  const secret =
    process.env.ADMIN_SESSION_SECRET ??
    "aicompfinbm_admin_hmac_secret_2026_institutional";
  return { email, password, secret };
}

function signPayload(payloadB64: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(payloadB64)
    .digest("base64url");
}

function timingSafeMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(
  inputEmail: string,
  inputPassword: string
): boolean {
  const { email, password } = getAdminConfig();
  const emailMatch =
    inputEmail.trim().toLowerCase() === email.trim().toLowerCase();
  const passwordMatch = timingSafeMatch(inputPassword, password);
  return emailMatch && passwordMatch;
}

export function createAdminSessionToken(email: string): string {
  const { secret } = getAdminConfig();
  const payload = JSON.stringify({
    email,
    exp: Date.now() + SESSION_TTL_MS,
  });
  const payloadB64 = Buffer.from(payload).toString("base64url");
  const sig = signPayload(payloadB64, secret);
  return `${payloadB64}.${sig}`;
}

export function verifyAdminSessionToken(
  token: string | undefined
): { valid: boolean; email?: string } {
  if (!token) return { valid: false };
  const parts = token.split(".");
  if (parts.length !== 2) return { valid: false };

  const [payloadB64, sig] = parts;
  const { secret } = getAdminConfig();
  const expectedSig = signPayload(payloadB64, secret);
  if (!timingSafeMatch(sig, expectedSig)) {
    return { valid: false };
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as { email?: string; exp?: number };
    if (!parsed.exp || Date.now() > parsed.exp || !parsed.email) {
      return { valid: false };
    }
    return { valid: true, email: parsed.email };
  } catch {
    return { valid: false };
  }
}

export async function getAuthenticatedAdmin(): Promise<{
  authenticated: boolean;
  email?: string;
}> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const result = verifyAdminSessionToken(token);
  return { authenticated: result.valid, email: result.email };
}
