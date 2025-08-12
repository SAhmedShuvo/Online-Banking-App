import { NextRequest, NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";

const sql = neon(
  "postgresql://neondb_owner:npg_eRyrCBVq81tN@ep-still-smoke-af96leur-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
);

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const number = searchParams.get("number");

    if (!number) {
      return NextResponse.json(
        { success: false, message: "User number is required" },
        { status: 400 }
      );
    }

    // Get user info including role
    const userData = await sql`
      SELECT name, number, email, role FROM users WHERE number = ${number}
    `;

    if (userData.length === 0) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    // Get balance from balance table
    const balanceData = await sql`
      SELECT balance FROM balance WHERE account_number = ${number}
    `;

    const user = userData[0];
    const balance = balanceData.length > 0 ? balanceData[0].balance : 0;

    return NextResponse.json({
      success: true,
      user: {
        ...user,
        balance,
      },
    });
  } catch (error) {
    console.error("Search user error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
