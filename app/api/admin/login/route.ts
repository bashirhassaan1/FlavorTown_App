import { NextRequest, NextResponse } from "next/server";

const ADMIN_SESSION_COOKIE = "admin_session";
const ADMIN_ACCESS_KEY = process.env.ADMIN_PANEL_KEY || "";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { accessKey?: string };
    const submittedKey = body.accessKey?.trim() ?? "";

    if (!ADMIN_ACCESS_KEY || !submittedKey || submittedKey !== ADMIN_ACCESS_KEY) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const response = NextResponse.json({ success: true });
    response.cookies.set(ADMIN_SESSION_COOKIE, ADMIN_ACCESS_KEY, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 8,
    });
    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
