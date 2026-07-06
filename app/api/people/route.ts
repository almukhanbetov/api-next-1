import { db } from "@/lib/db";

export async function GET() {
  const result = await db.query(
    "SELECT * FROM people ORDER BY id"
  );

  return Response.json(result.rows);
}

export async function POST(request: Request) {
  const body = await request.json();

  const name = String(body.name || "").trim();

  if (name === "") {
    return Response.json(
      { error: "Введите имя" },
      { status: 400 }
    );
  }

  const result = await db.query(
    "INSERT INTO people (name) VALUES ($1) RETURNING *",
    [name]
  );

  return Response.json(result.rows[0], {
    status: 201,
  });
}