import { NextRequest, NextResponse } from "next/server";

// POST /api/booking
export async function POST(request: NextRequest) {
  try {
    // TODO: Rate limiting
    // TODO: Parse body
    // TODO: Validate with Zod
    // TODO: Delegate to service
    // TODO: Generate WA URL
    // TODO: Return standardized response
    return NextResponse.json(
      { success: true, data: { message: "Booking endpoint - not implemented" } },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred" } },
      { status: 500 }
    );
  }
}
