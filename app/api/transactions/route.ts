import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

const sql = neon('postgresql://neondb_owner:npg_eRyrCBVq81tN@ep-still-smoke-af96leur-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require');

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const number = searchParams.get('number');

    if (!number) {
      return NextResponse.json({ success: false, message: 'Account number is required' }, { status: 400 });
    }

    // Fetch balance
    const balanceResult = await sql`
      SELECT balance FROM balance WHERE account_number = ${number}
    `;
    const balance = balanceResult[0]?.balance ?? 0;

    // Fetch deposits
    const deposits = await sql`
      SELECT 'deposit' as type, sender, receiver, amount, reference, status, created_at 
      FROM deposit 
      WHERE sender = ${number} OR receiver = ${number}
    `;

    console.log(deposits) 
    // Fetch withdrawals
    const withdrawals = await sql`
      SELECT 'withdraw' as type, sender, receiver, amount, reference, status, created_at 
      FROM withdraw 
      WHERE sender = ${number} OR receiver = ${number}
    `;

    // Fetch transfers — remove reference (not in table)
    const transfers = await sql`
      SELECT 'transfer' as type, sender, receiver, amount, 'completed' as status, created_at 
      FROM transfer 
      WHERE sender = ${number} OR receiver = ${number}
    `;

    // Combine and sort transactions
    const transactions = [...deposits, ...withdrawals, ...transfers].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    return NextResponse.json({
      success: true,
      balance,
      transactions,
    });
  } catch (error) {
    console.error('Error fetching transactions:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch transactions' }, { status: 500 });
  }
}
