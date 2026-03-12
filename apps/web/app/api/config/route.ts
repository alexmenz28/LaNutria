import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    console.error(
      "NEXT_PUBLIC_API_URL environment variable is not set on the server."
    );
    return NextResponse.json(
      { error: "API configuration is missing." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    apiUrl: apiUrl,
  });
}
