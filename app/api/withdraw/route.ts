import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

const sql = neon('postgresql://neondb_owner:npg_eRyrCBVq81tN@ep-still-smoke-af96leur-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require');

export async function POST(req: NextRequest) {
  try {
    const { senderNumber, agentNumber, amount, reference } = await req.json();

    // Validate inputs
    if (!senderNumber || !agentNumber || !amount) {
      return NextResponse.json({ success: false, message: 'Missing required fields' }, { status: 400 });
    }

    // Check if user has sufficient balance
    const balanceResult = await sql`
      SELECT balance FROM balance WHERE account_number = ${senderNumber} LIMIT 1
    `;

    if (balanceResult.length === 0 || balanceResult[0].balance < amount) {
      return NextResponse.json({ success: false, message: 'Insufficient balance' }, { status: 400 });
    }

    // Insert withdraw request with pending status
    await sql`
      INSERT INTO withdraw (sender, receiver, amount, reference, status, created_at)
      VALUES (${senderNumber}, ${agentNumber}, ${amount}, ${reference}, 'pending', NOW())
    `;

    return NextResponse.json({
      success: true,
      message: 'Withdraw request sent successfully',
    });
  } catch (error) {
    console.error('Withdraw request error:', error);
    return NextResponse.json({ success: false, message: 'Failed to process withdraw request' }, { status: 500 });
  }
}

// Get withdraw history for a user
export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const number = searchParams.get('number');

    if (!number) {
      return NextResponse.json({ success: false, message: 'Account number is required' }, { status: 400 });
    }

    const withdrawals = await sql`
      SELECT * FROM withdraw
      WHERE sender = ${number} OR receiver = ${number}
      ORDER BY created_at DESC
    `;

    return NextResponse.json({
      success: true,
      withdrawals,
    });
  } catch (error) {
    console.error('Error fetching withdraw history:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch withdraw history' }, { status: 500 });
  }
}