import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";

const sql = neon(
  "postgresql://neondb_owner:npg_eRyrCBVq81tN@ep-still-smoke-af96leur-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
);

export async function POST(req: NextRequest) {
  try {
    const { sender, agentNumber, amount, reference } = await req.json();

    if (!sender || !agentNumber || !amount) {
      return NextResponse.json(
        { success: false, message: "All fields required" },
        { status: 400 }
      );
    }

    if (amount <= 0) {
      return NextResponse.json(
        { success: false, message: "Amount must be positive" },
        { status: 400 }
      );
    }

    // Check if agent exists
    const agentCheck = await sql`
      SELECT number FROM users WHERE number = ${agentNumber}
    `;
    if (agentCheck.length === 0) {
      return NextResponse.json(
        { success: false, message: "Agent does not exist" },
        { status: 404 }
      );
    }

    // Check sender's balance

    // Insert deposit request
    await sql`
      INSERT INTO deposit (sender, receiver, amount, reference, status, created_at)
      VALUES (${agentNumber}, ${sender},  ${amount}, ${reference}, 'pending', CURRENT_TIMESTAMP)
    `;

    return NextResponse.json(
      { success: true, message: "Deposit Request successful" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Deposit error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong" },
      { status: 500 }
    );
  }
}
