import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import {
  ADMIN_COOKIE_NAME,
  getExpectedAdminCredentials,
  signAdminToken,
  timingSafeEqualStr,
} from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid credentials format" },
        { status: 400 }
      );
    }

    const expected = getExpectedAdminCredentials();
    const emailMatch = timingSafeEqualStr(parsed.data.email.toLowerCase(), expected.email);
    const passMatch = timingSafeEqualStr(parsed.data.password, expected.password);

    if (!emailMatch || !passMatch) {
      return NextResponse.json({ error: "Invalid admin email or password." }, { status: 401 });
    }

    const token = await signAdminToken(expected.email);
    const isHttps =
      req.headers.get("x-forwarded-proto") === "https" ||
      req.nextUrl.protocol === "https:";
    const res = NextResponse.json({ ok: true, email: expected.email, tokenType: "Bearer/Cookie" });

    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 24, // 24 hours
    });

    return res;
  } catch {
    return NextResponse.json({ error: "Authentication failed." }, { status: 500 });
  }
}
