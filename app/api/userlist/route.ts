import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";

const sql = neon(
  "postgresql://neondb_owner:npg_eRyrCBVq81tN@ep-still-smoke-af96leur-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
);

export async function GET() {
  try {
    const agents = await sql`
      SELECT name, email, number
      FROM users
      WHERE role = 'user'
      ORDER BY name;
    `;

    return NextResponse.json({ agents });
  } catch (error) {
    console.error("GET users error:", error);
    return NextResponse.json(
      { message: "Failed to fetch users" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { number } = await req.json();
    if (!number)
      return NextResponse.json(
        { message: "Phone number is required" },
        { status: 400 }
      );

    // Delete agent by number
    await sql`
      DELETE FROM users WHERE number = ${number} AND role = 'role'
    `;

    return NextResponse.json({ message: "User deleted" });
  } catch (error) {
    console.error("DELETE user error:", error);
    return NextResponse.json(
      { message: "Failed to delete user" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { number, name, email } = await req.json();

    if (!number || !name || !email) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    // Update agent info
    await sql`
      UPDATE users
      SET name = ${name}, email = ${email}
      WHERE number = ${number} AND role = 'user'
    `;

    return NextResponse.json({ message: "User updated" });
  } catch (error) {
    console.error("PUT agent error:", error);
    return NextResponse.json(
      { message: "Failed to update agent" },
      { status: 500 }
    );
  }
}
