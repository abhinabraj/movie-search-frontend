import { NextResponse } from "next/server";
import { MOCK_MOVIES_LIST } from "../fixtures";

export async function GET() {
  return NextResponse.json(MOCK_MOVIES_LIST, { status: 200 });
}
