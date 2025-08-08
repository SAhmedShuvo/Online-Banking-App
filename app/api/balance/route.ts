import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';

const sql = neon('postgresql://neondb_owner:npg_eRyrCBVq81tN@ep-still-smoke-af96leur-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require');

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const number = searchParams.get('number');

  if (!number) {
    return NextResponse.json({ error: 'Account number is required' }, { status: 400 });
  }

  try {
    const result = await sql`
      SELECT balance 
      FROM balance 
      WHERE account_number = ${number}
      LIMIT 1
    `;

    if (result.length === 0) {
      return NextResponse.json({ balance: 0 }, { status: 200 });
    }

    return NextResponse.json({ balance: result[0].balance }, { status: 200 });
  } catch (error) {
    console.error('Error fetching balance:', error);
    return NextResponse.json({ error: 'Failed to fetch balance' }, { status: 500 });
  }
}