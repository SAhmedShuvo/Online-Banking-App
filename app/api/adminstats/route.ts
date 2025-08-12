import { neon } from '@neondatabase/serverless';
import { NextRequest, NextResponse } from 'next/server';

const sql = neon(
  'postgresql://neondb_owner:npg_eRyrCBVq81tN@ep-still-smoke-af96leur-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require'
);

export async function GET(req: NextRequest) {
  try {
    // Count total users (excluding admins, assuming role column exists)
    const usersResult = await sql`SELECT COUNT(*) FROM users WHERE role = 'user'`;
    const totalUsers = Number(usersResult[0]?.count ?? 0);

    // Count total agents
    const agentsResult = await sql`SELECT COUNT(*) FROM users WHERE role = 'agent'`;
    const totalAgents = Number(agentsResult[0]?.count ?? 0);

    // Count total transactions from deposit, withdraw, and transfer tables
    const depositCountResult = await sql`SELECT COUNT(*) FROM deposit`;
    const withdrawCountResult = await sql`SELECT COUNT(*) FROM withdraw`;
    const transferCountResult = await sql`SELECT COUNT(*) FROM transfer`;

    const totalTransactions =
      Number(depositCountResult[0]?.count ?? 0) +
      Number(withdrawCountResult[0]?.count ?? 0) +
      Number(transferCountResult[0]?.count ?? 0);

    return NextResponse.json({
      success: true,
      totalUsers,
      totalAgents,
      totalTransactions,
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}
