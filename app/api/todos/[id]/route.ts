import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  const user = getCurrentUser(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await context.params;
  const todoId = Number(id);
  if (Number.isNaN(todoId)) {
    return NextResponse.json({ error: "Invalid todo ID." }, { status: 400 });
  }

  const body = await request.json();
  const updates: { title?: string; completed?: boolean } = {};

  if (typeof body.title === "string") {
    updates.title = body.title.trim();
  }
  if (typeof body.completed === "boolean") {
    updates.completed = body.completed;
  }

  const todo = await prisma.todo.updateMany({
    where: { id: todoId, userId: user.userId },
    data: updates,
  });

  if (todo.count === 0) {
    return NextResponse.json({ error: "Todo not found." }, { status: 404 });
  }

  return NextResponse.json({ message: "Todo updated." });
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const user = getCurrentUser(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await context.params;
  const todoId = Number(id);
  if (Number.isNaN(todoId)) {
    return NextResponse.json({ error: "Invalid todo ID." }, { status: 400 });
  }

  await prisma.todo.deleteMany({
    where: { id: todoId, userId: user.userId },
  });

  return NextResponse.json({ message: "Todo deleted." });
}
