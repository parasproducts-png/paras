import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "paras_admin_token";

function getJwtSecret(): Uint8Array {
  const secret =
    process.env.JWT_SECRET ||
    "paras-products-dev-secret-change-in-production-env-2026-min-32-chars";
  return new TextEncoder().encode(secret);
}

export interface AdminTokenPayload {
  email: string;
  role: "admin";
  iat?: number;
  exp?: number;
}

export function getExpectedAdminCredentials(): { email: string; password: string } {
  return {
    email: (process.env.ADMIN_EMAIL || "parasproducts@parasproduct.com").trim().toLowerCase(),
    password: (process.env.ADMIN_PASSWORD || "ParasAdmin@2026!").trim(),
  };
}

// Constant-time string comparison safe for Edge & Node runtimes
export function timingSafeEqualStr(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i++) {
    diff |= ab[i] ^ bb[i];
  }
  return diff === 0;
}

export async function signAdminToken(email: string): Promise<string> {
  return new SignJWT({ email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .setIssuer("paras-products")
    .setAudience("paras-admin")
    .sign(getJwtSecret());
}

export async function verifyAdminToken(token: string | undefined | null): Promise<AdminTokenPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getJwtSecret(), {
      issuer: "paras-products",
      audience: "paras-admin",
    });
    if (payload.role !== "admin" || typeof payload.email !== "string") {
      return null;
    }
    return {
      email: payload.email,
      role: "admin",
      iat: payload.iat,
      exp: payload.exp,
    };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminTokenPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}

export async function verifyAdminRequest(req: NextRequest): Promise<AdminTokenPayload | null> {
  const authHeader = req.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const bearer = authHeader.slice(7).trim();
    const verified = await verifyAdminToken(bearer);
    if (verified) return verified;
  }
  const cookieToken = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(cookieToken);
}
