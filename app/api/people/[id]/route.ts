import { db } from "@/lib/db";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  _request: Request,
  { params }: Context
) {
  const { id } = await params;

  const result = await db.query(
    "SELECT * FROM people WHERE id = $1",
    [id]
  );

  if (result.rows.length === 0) {
    return Response.json(
      { error: "Человек не найден" },
      { status: 404 }
    );
  }

  return Response.json(result.rows[0]);
}

export async function PUT(
  request: Request,
  { params }: Context
) {
  const { id } = await params;

  const body = await request.json();
  const name = String(body.name || "").trim();

  if (name === "") {
    return Response.json(
      { error: "Введите имя" },
      { status: 400 }
    );
  }

  const result = await db.query(
    "UPDATE people SET name = $1 WHERE id = $2 RETURNING *",
    [name, id]
  );

  if (result.rows.length === 0) {
    return Response.json(
      { error: "Человек не найден" },
      { status: 404 }
    );
  }

  return Response.json(result.rows[0]);
}

export async function DELETE(
  _request: Request,
  { params }: Context
) {
  const { id } = await params;

  const result = await db.query(
    "DELETE FROM people WHERE id = $1 RETURNING *",
    [id]
  );

  if (result.rows.length === 0) {
    return Response.json(
      { error: "Человек не найден" },
      { status: 404 }
    );
  }

  return Response.json({
    message: "Человек удалён",
    person: result.rows[0],
  });
}