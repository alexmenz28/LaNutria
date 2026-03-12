import { NextRequest, NextResponse } from "next/server";
import { getAuth0LoginUrl } from "@/lib/auth0";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    // Get the base URL from environment variable or request
    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL ||
      `${request.nextUrl.protocol}//${request.nextUrl.host}`;

    // Generate the login URL with state
    const state = Math.random().toString(36).substring(7);
    const loginUrl = getAuth0LoginUrl(baseUrl, state);

    return NextResponse.json({
      loginUrl,
      state,
    });
  } catch (error) {
    console.error("Error generating login URL:", error);
    return NextResponse.json(
      { error: "Failed to generate login URL" },
      { status: 500 }
    );
  }
}
