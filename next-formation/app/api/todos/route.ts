import { NextResponse } from "next/server";
import { getTodos, addTodo } from "@/lib/todos";

export async function GET() {
  return NextResponse.json(getTodos());
}

export async function POST(request: Request) {
  const body = await request.json();

  const title = body.title?.trim();

  if (!title) {
    return NextResponse.json(
      { error: "Le titre est obligatoire." },
      { status: 400 }
    );
  }

  if (title.length > 120) {
    return NextResponse.json(
      { error: "120 caractères maximum." },
      { status: 400 }
    );
  }

  const todo = addTodo(title);

  return NextResponse.json(todo, { status: 201 });
}