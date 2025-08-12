import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";

const sql = neon(
  "postgresql://neondb_owner:npg_eRyrCBVq81tN@ep-still-smoke-af96leur-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
);

export async function POST(req: NextRequest) {
  try {
    const { senderNumber, receiverNumber, amount, reference, password } =
      await req.json();

    // Validate inputs
    if (!senderNumber || !receiverNumber || !amount || !password) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Amount must be a positive number
    const transferAmount = Number(amount);
    if (isNaN(transferAmount) || transferAmount <= 0) {
      return NextResponse.json(
        { success: false, message: "Invalid amount" },
        { status: 400 }
      );
    }

    // Check sender exists + lock row to prevent race condition
    const senderResult = await sql`
      SELECT balance FROM balance 
      WHERE account_number = ${senderNumber} 
      FOR UPDATE
      LIMIT 1
    `;

    if (senderResult.length === 0) {
      return NextResponse.json(
        { success: false, message: "Sender account not found" },
        { status: 404 }
      );
    }

    // Check receiver exists + role = 'user'
    const receiverResult = await sql`
      SELECT b.account_number 
      FROM balance b
      JOIN users u ON u.number = b.account_number
      WHERE b.account_number = ${receiverNumber} AND u.role = 'user'
      LIMIT 1
    `;

    if (receiverResult.length === 0) {
      return NextResponse.json(
        { success: false, message: "Receiver must be a valid user" },
        { status: 404 }
      );
    }

    // Check password
    const senderpassword = await sql`
      SELECT password FROM users WHERE number = ${senderNumber} LIMIT 1
    `;
    const senderpass = senderpassword[0]?.password;
    if (senderpass !== password) {
      return NextResponse.json(
        { success: false, message: "Incorrect password" },
        { status: 400 }
      );
    }

    // Check balance
    const senderBalance = senderResult[0].balance;
    if (senderBalance < transferAmount) {
      return NextResponse.json(
        { success: false, message: "Insufficient balance" },
        { status: 400 }
      );
    }

    // Deduct from sender
    await sql`
      UPDATE balance 
      SET balance = balance - ${transferAmount} 
      WHERE account_number = ${senderNumber}
    `;

    // Credit receiver
    await sql`
      UPDATE balance 
      SET balance = balance + ${transferAmount} 
      WHERE account_number = ${receiverNumber}
    `;

    // Log transaction
    await sql`
      INSERT INTO transfer (sender, receiver, amount, reference, created_at)
      VALUES (${senderNumber}, ${receiverNumber}, ${transferAmount}, ${reference}, NOW())
    `;

    return NextResponse.json({
      success: true,
      message: "Transfer completed successfully",
    });
  } catch (error) {
    console.error("Transfer error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to process transfer" },
      { status: 500 }
    );
  }
}
