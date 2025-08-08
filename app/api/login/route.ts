import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";

const sql = neon(
  "postgresql://neondb_owner:npg_eRyrCBVq81tN@ep-still-smoke-af96leur-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
);

export async function POST(req: NextRequest) {
  try {
    const { number, password, role } = await req.json();

    const result = await sql`
      SELECT id, name, email, number, role
      FROM users
      WHERE number = ${number} AND password = ${password} AND role = ${role}
      LIMIT 1
    `;

    if (result.length === 0) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    // You can set cookies/session here later
    return NextResponse.json(
      { message: "Login successful", role: result[0].role, user: result[0] },
      { status: 200 }
    );
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
