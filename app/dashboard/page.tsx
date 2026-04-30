"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
};

export default function DashboardPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState("");
  const router = useRouter();

  useEffect(() => {
    void checkAuthAndFetchTodos();
  }, []);

  async function checkAuthAndFetchTodos() {
    setLoading(true);
    setError("");

    const response = await fetch("/api/todos");
    if (response.status === 401) {
      router.push("/login");
      return;
    }

    const data = await response.json();

    if (!response.ok) {
      setError(data.error || "Unable to load todos.");
      setLoading(false);
      return;
    }

    setTodos(data);
    setLoading(false);
  }

  async function handleAddTodo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;

    setSaving(true);
    setError("");

    const response = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    const data = await response.json();
    setSaving(false);

    if (!response.ok) {
      setError(data.error || "Unable to add todo.");
      return;
    }

    setTitle("");
    setTodos((current) => [data, ...current]);
  }

  async function handleToggle(todo: Todo) {
    const response = await fetch(`/api/todos/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed }),
    });
    if (!response.ok) {
      const data = await response.json();
      setError(data.error || "Unable to update todo.");
      return;
    }
    setTodos((current) => current.map((item) => (item.id === todo.id ? { ...item, completed: !item.completed } : item)));
  }

  async function handleEdit(todo: Todo) {
    setEditingId(todo.id);
    setEditValue(todo.title);
  }

  async function handleSaveEdit(todoId: number) {
    if (!editValue.trim()) return;

    const response = await fetch(`/api/todos/${todoId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editValue.trim() }),
    });
    if (!response.ok) {
      const data = await response.json();
      setError(data.error || "Unable to update todo.");
      return;
    }
    setTodos((current) => current.map((item) => (item.id === todoId ? { ...item, title: editValue.trim() } : item)));
    setEditingId(null);
    setEditValue("");
  }

  async function handleCancelEdit() {
    setEditingId(null);
    setEditValue("");
  }

  async function handleDelete(todoId: number) {
    const response = await fetch(`/api/todos/${todoId}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      const data = await response.json();
      setError(data.error || "Unable to remove todo.");
      return;
    }
    setTodos((current) => current.filter((item) => item.id !== todoId));
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <header className="mb-8 flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/70 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold">Your Todos</h1>
            <p className="mt-2 text-sm text-slate-500">Create, update, complete, and delete items assigned only to you.</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:border-slate-300"
          >
            Log out
          </button>
        </header>

        <section className="mb-6 rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/70">
          <form className="flex flex-col gap-4 sm:flex-row" onSubmit={handleAddTodo}>
            <label className="flex-1">
              <span className="sr-only">New todo</span>
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Add a new todo"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-400"
              />
            </label>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {saving ? "Saving..." : "Add Todo"}
            </button>
          </form>
          {error && <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
        </section>

        <section className="space-y-4">
          {loading ? (
            <div className="rounded-3xl bg-white p-8 shadow-lg shadow-slate-200/70">Loading todos...</div>
          ) : todos.length === 0 ? (
            <div className="rounded-3xl bg-white p-8 text-slate-500 shadow-lg shadow-slate-200/70">No todos yet. Add your first task!</div>
          ) : (
            todos.map((todo) => (
              <div key={todo.id} className="rounded-3xl bg-white p-5 shadow-lg shadow-slate-200/70">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1">
                    <button
                      type="button"
                      onClick={() => void handleToggle(todo)}
                      className={`mr-3 inline-flex h-10 w-10 items-center justify-center rounded-full border text-sm transition ${todo.completed ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"}`}
                    >
                      {todo.completed ? "✓" : "○"}
                    </button>
                    {editingId === todo.id ? (
                      <input
                        value={editValue}
                        onChange={(event) => setEditValue(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") {
                            void handleSaveEdit(todo.id);
                          } else if (event.key === "Escape") {
                            handleCancelEdit();
                          }
                        }}
                        className="text-lg font-medium bg-transparent border-b-2 border-slate-300 focus:border-slate-500 outline-none px-1 py-0.5"
                        autoFocus
                      />
                    ) : (
                      <span className={`text-lg font-medium ${todo.completed ? "text-slate-400 line-through" : "text-slate-900"}`}>
                        {todo.title}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {editingId === todo.id ? (
                      <>
                        <button
                          type="button"
                          onClick={() => void handleSaveEdit(todo.id)}
                          className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={handleCancelEdit}
                          className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => void handleEdit(todo)}
                          className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDelete(todo.id)}
                          className="rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
}
