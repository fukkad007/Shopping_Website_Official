import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { passcode } = await req.json();

    const correctPasscode = process.env.ADMIN_PASSCODE;

    if (!correctPasscode) {
      console.error("ADMIN_PASSCODE is not set in environment variables.");
      return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
    }

    if (passcode === correctPasscode) {
      // Create response
      const response = NextResponse.json({ success: true });
      
      // Set HTTP-only secure cookie
      response.cookies.set({
        name: "fukkad_admin_session",
        value: "authenticated",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 1 week
      });

      return response;
    } else {
      return NextResponse.json({ error: "Invalid passcode" }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
