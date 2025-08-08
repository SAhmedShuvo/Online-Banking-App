// app/api/register/route.ts
import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";

const sql = neon(
  "postgresql://neondb_owner:npg_eRyrCBVq81tN@ep-still-smoke-af96leur-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
);

interface RegisterRequest {
  name: string;
  email: string;
  number: string;
  password: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: RegisterRequest = await request.json();
    const { name, email, number, password } = body;
    //console.log(name)

    // Step 1: Basic validation
    if (!email || !password || !name || !number) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // Step 2: Check if email already exists
    const checkUser = await sql`
      SELECT * FROM users WHERE number = ${number};
    `;
    //console.log(checkUser)

    if (checkUser.length > 0) {
      return NextResponse.json(
        { error: "Number already exists" },
        { status: 409 }
      );
    }
    await sql`
      INSERT INTO users (name, email, number, password, role)
      VALUES (${name}, ${email}, ${number}, ${password}, 'user');
    `;

    // Step 4: Insert initial balance
    await sql`
      INSERT INTO balance (account_number, balance)
      VALUES (${number}, 0);
    `;

    // Step 5: Respond with success
    return NextResponse.json(
      {
        message: "User registered successfully",
        data: {
          name,
          number,
          email,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error in /api/register:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
