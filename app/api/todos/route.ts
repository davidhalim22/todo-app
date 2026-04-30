import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { validateTodoTitle } from "@/lib/validators";

export async function GET(request: Request) {
  const user = getCurrentUser(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const todos = await prisma.todo.findMany({
    where: { userId: user.userId },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(todos);
}

export async function POST(request: Request) {
  const user = getCurrentUser(request);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const body = await request.json();
  const { title } = body;

  if (!validateTodoTitle(title)) {
    return NextResponse.json({ error: "Todo title must be at least 3 characters." }, { status: 400 });
  }

  const todo = await prisma.todo.create({
    data: {
      title: title.trim(),
      userId: user.userId,
    },
  });

  return NextResponse.json(todo, { status: 201 });
}
