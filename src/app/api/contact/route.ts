import { NextResponse } from "next/server";
import { db } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const query = `
      INSERT INTO contact_submission (name, email, phone, subject, message)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;

    const values = [
      data.name,
      data.email,
      data.phone || null,
      data.subject,
      data.message,
    ];

    const result = await db.query(query, values);
    const submission = result.rows[0];

    return NextResponse.json({ success: true, submission }, { status: 201 });
  } catch (error) {
    console.error("Failed to save contact submission:", error);
    return NextResponse.json(
      { error: "Failed to save contact submission" },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const result = await db.query(
      "SELECT COUNT(*) as count FROM contact_submission",
    );
    const count = parseInt(result.rows[0].count, 10);

    return NextResponse.json({ count });
  } catch (error) {
    console.error("Failed to fetch contact submissions count:", error);
    return NextResponse.json(
      { error: "Failed to fetch contact submissions count" },
      { status: 500 },
    );
  }
}
