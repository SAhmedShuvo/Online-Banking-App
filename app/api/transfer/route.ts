import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

const sql = neon('postgresql://neondb_owner:npg_eRyrCBVq81tN@ep-still-smoke-af96leur-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require');

export async function POST(req: NextRequest) {
  try {
    const { senderNumber, receiverNumber, amount, reference } = await req.json();

    // Validate inputs
    if (!senderNumber || !receiverNumber || !amount) {
      return NextResponse.json({ success: false, message: 'Missing required fields' }, { status: 400 });
    }

    // Check if sender and receiver exist
    const senderResult = await sql`
      SELECT balance FROM balance WHERE account_number = ${senderNumber} LIMIT 1
    `;

    const receiverResult = await sql`
      SELECT account_number FROM balance WHERE account_number = ${receiverNumber} LIMIT 1
    `;

    if (senderResult.length === 0) {
      return NextResponse.json({ success: false, message: 'Sender account not found' }, { status: 404 });
    }

    if (receiverResult.length === 0) {
      return NextResponse.json({ success: false, message: 'Receiver account not found' }, { status: 404 });
    }

    // Check if sender has sufficient balance
    const senderBalance = senderResult[0].balance;
    if (senderBalance < amount) {
      return NextResponse.json({ success: false, message: 'Insufficient balance' }, { status: 400 });
    }

    // Begin transaction
    await sql.begin(async (tx) => {
      // Deduct from sender
      await tx`
        UPDATE balance 
        SET balance = balance - ${amount} 
        WHERE account_number = ${senderNumber}
      `;

      // Add to receiver
      await tx`
        UPDATE balance 
        SET balance = balance + ${amount} 
        WHERE account_number = ${receiverNumber}
      `;

      // Record the transfer
      await tx`
        INSERT INTO transfer (sender, receiver, amount, reference, created_at)
        VALUES (${senderNumber}, ${receiverNumber}, ${amount}, ${reference}, NOW())
      `;
    });

    return NextResponse.json({
      success: true,
      message: 'Transfer completed successfully',
    });
  } catch (error) {
    console.error('Transfer error:', error);
    return NextResponse.json({ success: false, message: 'Failed to process transfer' }, { status: 500 });
  }
}

// Get transfer history for a user
export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const number = searchParams.get('number');

    if (!number) {
      return NextResponse.json({ success: false, message: 'Account number is required' }, { status: 400 });
    }

    const transfers = await sql`
      SELECT * FROM transfer
      WHERE sender = ${number} OR receiver = ${number}
      ORDER BY created_at DESC
    `;

    return NextResponse.json({
      success: true,
      transfers,
    });
  } catch (error) {
    console.error('Error fetching transfer history:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch transfer history' }, { status: 500 });
  }
}