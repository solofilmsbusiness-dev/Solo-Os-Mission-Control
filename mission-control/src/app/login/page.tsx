import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

async function authenticate(formData: FormData) {
  'use server';
  const password = formData.get('password')?.toString() ?? '';
  const expected = process.env.LOCAL_DASHBOARD_PASSWORD || 'demo123';
  if (password !== expected) {
    redirect('/login?error=invalid');
  }
  cookies().set('solo-session', 'active', {
    httpOnly: true,
    secure: false,
    path: '/',
    maxAge: 60 * 60 * 6,
  });
  redirect('/');
}

export default function LoginPage({ searchParams }: { searchParams: { error?: string } }) {
  const hasError = searchParams?.error === 'invalid';
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-white">
      <form action={authenticate} className="w-full max-w-sm bg-slate-900 border border-white/10 rounded-xl p-6 space-y-4">
        <h1 className="text-xl font-semibold text-center">Solo OS 2.26 Login</h1>
        <p className="text-sm text-slate-300 text-center">Enter the dashboard password to continue.</p>
        <input
          type="password"
          name="password"
          className="w-full rounded-lg bg-slate-800 border border-white/10 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          placeholder="Password"
          required
        />
        {hasError && <p className="text-sm text-red-400">Incorrect password. Try again.</p>}
        <button
          type="submit"
          className="w-full bg-cyan-400 text-slate-900 font-semibold py-2 rounded-lg hover:bg-cyan-300 transition"
        >
          Enter Mission Control
        </button>
      </form>
    </div>
  );
}
