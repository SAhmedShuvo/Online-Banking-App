import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";

const sql = neon(
  "postgresql://neondb_owner:npg_eRyrCBVq81tN@ep-still-smoke-af96leur-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
);

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const receiver = searchParams.get("receiver");

  if (!receiver) {
    return NextResponse.json(
      { success: false, message: "Receiver number required" },
      { status: 400 }
    );
  }

  try {
    const result = await sql`
      SELECT id, sender, receiver, amount, reference, status, created_at
      FROM withdraw
      WHERE sender = ${receiver} AND status = 'pending'
      ORDER BY created_at DESC
    `;

    return NextResponse.json(
      { success: true, withdraws: result },
      { status: 200 }
    );
  } catch (error) {
    console.error("Fetch withdraws error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const { sender, receiver, amount, reference, password } = await req.json();

    if (!sender || !receiver || !amount || !reference || !password) {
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

    // Check if receiver exists
    const receiverCheck = await sql`
      SELECT number FROM users WHERE number = ${receiver}
    `;
    if (receiverCheck.length === 0) {
      return NextResponse.json(
        { success: false, message: "Receiver does not exist" },
        { status: 404 }
      );
    }

    // Fetch sender's password and verify (plain text comparison)
    const senderData = await sql`
      SELECT password FROM users WHERE number = ${sender}
    `;
    if (senderData.length === 0) {
      return NextResponse.json(
        { success: false, message: "Sender not found" },
        { status: 404 }
      );
    }
    const storedPassword = senderData[0].password;
    if (password !== storedPassword) {
      return NextResponse.json(
        { success: false, message: "Invalid password" },
        { status: 401 }
      );
    }

    // Check sender's balance
    const balanceData = await sql`
      SELECT balance FROM balance WHERE account_number = ${receiver}
    `;
    if (balanceData.length === 0 || balanceData[0].balance < amount) {
      return NextResponse.json(
        { success: false, message: "Insufficient balance" },
        { status: 400 }
      );
    }

    // Perform transaction: Insert deposit and update balances
    try {
      await sql`
    INSERT INTO withdraw (sender, receiver, amount, reference, status, created_at)
    VALUES (${sender}, ${receiver}, ${amount}, ${reference}, 'accepted', CURRENT_TIMESTAMP)
  `;

      // Deduct amount from sender balance
      await sql`
    UPDATE balance SET balance = balance - ${amount} WHERE account_number = ${receiver}
  `;

      // Add amount to receiver balance
      await sql`
    UPDATE balance SET balance = balance + ${amount} WHERE account_number = ${sender}
  `;

      return NextResponse.json(
        { success: true, message: "Deposit successful" },
        { status: 200 }
      );
    } catch (txError) {
      await sql`ROLLBACK;`;
      console.error("Transaction error:", txError);
      return NextResponse.json(
        { success: false, message: "Withdraw failed" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Deposit error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong" },
      { status: 500 }
    );
  }
}
