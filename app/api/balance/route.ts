import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";

const sql = neon(
  "postgresql://neondb_owner:npg_eRyrCBVq81tN@ep-still-smoke-af96leur-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
);

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const number = searchParams.get("number");

  if (!number) {
    return NextResponse.json(
      { success: false, message: "Account number is required" },
      { status: 400 }
    );
  }

  try {
    const result = await sql`
      SELECT balance FROM balance WHERE account_number = ${number}
    `;

    if (result.length === 0) {
      return NextResponse.json(
        { success: false, message: "Account not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, balance: result[0].balance });
  } catch (error) {
    console.error("Balance fetch error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch balance" },
      { status: 500 }
    );
  }
}
