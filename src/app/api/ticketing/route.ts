import { NextResponse } from "next/server";
import { db } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const query = `
      INSERT INTO ticketing_submission (name, email, phone, ticket_type, subject, description)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;

    const values = [
      data.name,
      data.email,
      data.phone || null,
      data.ticket_type,
      data.subject,
      data.description,
    ];

    const result = await db.query(query, values);
    const submission = result.rows[0];

    return NextResponse.json({ success: true, submission }, { status: 201 });
  } catch (error) {
    console.error("Failed to save ticketing submission:", error);
    return NextResponse.json(
      { error: "Failed to save ticketing submission" },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const result = await db.query(
      "SELECT COUNT(*) as count FROM ticketing_submission",
    );
    const count = parseInt(result.rows[0].count, 10);

    return NextResponse.json({ count });
  } catch (error) {
    console.error("Failed to fetch ticketing submissions count:", error);
    return NextResponse.json(
      { error: "Failed to fetch ticketing submissions count" },
      { status: 500 },
    );
  }
}
