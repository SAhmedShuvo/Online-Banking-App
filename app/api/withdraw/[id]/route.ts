import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";

const sql = neon(
  "postgresql://neondb_owner:npg_eRyrCBVq81tN@ep-still-smoke-af96leur-pooler.c-2.us-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
);

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { status } = await req.json();
    const id = params.id;

    if (!["accepted", "rejected"].includes(status)) {
      return NextResponse.json({ success: false, message: "Invalid status" }, { status: 400 });
    }

    // Fetch deposit
    const withdraw = await sql`SELECT sender, receiver, amount, status FROM withdraw WHERE id = ${id}`;
    if (withdraw.length === 0) {
      return NextResponse.json({ success: false, message: "Withdraw not found" }, { status: 404 });
    }
    if (withdraw[0].status !== "pending") {
      return NextResponse.json({ success: false, message: "Already processed" }, { status: 400 });
    }
   // console.log(status, "This is here")

    if (status === "accepted") {
      // Deduct from sender and add to receiver
      await sql`UPDATE balance SET balance = balance + ${withdraw[0].amount} WHERE account_number = ${withdraw[0].sender}`;
      await sql`UPDATE balance SET balance = balance - ${withdraw[0].amount} WHERE account_number = ${withdraw[0].receiver}`;
    }

    await sql`UPDATE withdraw SET status = ${status} WHERE id = ${id}`;
    return NextResponse.json({ success: true, message: `Withdraw ${status}` });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, message: "Something went wrong" }, { status: 500 });
  }
}
