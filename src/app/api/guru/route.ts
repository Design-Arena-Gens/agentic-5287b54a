import { NextRequest, NextResponse } from "next/server";
import { handleGuruRequest } from "@/lib/ai/property-guru";

export const runtime = "edge";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = handleGuruRequest(body);

    return NextResponse.json(
      {
        message: result.message,
      },
      { status: result.status },
    );
  } catch (error) {
    return NextResponse.json(
      {
        message: "Something went wrong while processing your request.",
        details:
          error instanceof Error ? error.message : "Unknown edge runtime error",
      },
      { status: 500 },
    );
  }
}
