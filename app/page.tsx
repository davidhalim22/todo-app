import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-6 py-16">
        <div className="w-full rounded-3xl bg-white p-10 shadow-xl shadow-slate-200/60 sm:p-14">
          <div className="space-y-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
              Todo List App
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Keep your tasks organized with secure authentication.
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Register, login, and manage personal todos with a clean Tailwind UI and a Prisma SQLite backend.
            </p>
            <div className="mx-auto flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/login" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-7 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
                Login
              </Link>
              <Link href="/register" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-300">
                Register
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
