import { loadDashboardData } from '@/lib/dashboard';
import Link from 'next/link';

const agentList = ['Brain', 'Research', 'Creator', 'Marketer', 'Ops', 'Courier'];

export default function HomePage() {
  const data = loadDashboardData();
  return (
    <div className="min-h-screen bg-[#030712] text-white">
      <header className="sticky top-0 z-10 border-b border-white/5 bg-[#050A13]/80 backdrop-blur-xl px-8 py-4 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Solo OS 2.26</p>
          <h1 className="text-3xl font-semibold">SOLO OS PRO online</h1>
          <p className="text-sm text-slate-400">Mission Control • Film-first operations</p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm">
          <StatusPill label="X" color="bg-emerald-400" />
          <StatusPill label="Discord" color="bg-emerald-400" />
          <StatusPill label="Telegram" color="bg-emerald-400" />
          <div className="rounded-full bg-[#0A1624] border border-white/10 px-4 py-2 flex items-center gap-2">
            <span className="text-xs text-slate-400">Spend today</span>
            <span className="font-semibold">${data.spendToday.toFixed(2)} / $5.00</span>
          </div>
        </div>
      </header>

      <main className="px-6 py-8 lg:px-10 space-y-8">
        <section className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4 rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-2xl p-6 shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Client Snapshot</p>
                <h2 className="text-2xl font-semibold mt-1">Solo OS Pro</h2>
              </div>
              <Link href="/logs" className="text-xs text-cyan-300 hover:underline">View ledger</Link>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 text-center">
              <Metric label="Posts today" value={data.postsToday} />
              <Metric label="Replies logged" value={data.repliesToday} />
              <Metric label="Discord posts" value={data.discordPosts} />
              <Metric label="Reminders" value={1} />
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-2xl p-6 shadow-[0_30px_60px_rgba(0,0,0,0.35)] space-y-3">
            <h2 className="text-xs uppercase tracking-[0.3em] text-slate-400">Spend & Tokens</h2>
            <p className="text-sm text-slate-400">Daily cap $5</p>
            <p className="text-3xl font-semibold">${data.spendToday.toFixed(2)}</p>
            <p className="text-xs text-slate-500">Tokens in/out: {data.tokensIn} / {data.tokensOut}</p>
            <div className="h-3 w-full rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400"
                style={{ width: `${Math.min(100, (data.spendToday / 5) * 100)}%` }}
              />
            </div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-4">
          <UserSlot title="SOLO OS PRO" status="Active" />
          <UserSlot title="Add user" status="Open" muted />
          <UserSlot title="Add user" status="Open" muted />
          <UserSlot title="Add user" status="Open" muted />
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 grid gap-4 md:grid-cols-2">
            {agentList.map((agent) => (
              <div key={agent} className="rounded-[24px] border border-white/10 bg-white/5 backdrop-blur-2xl p-5 shadow-[0_20px_40px_rgba(0,0,0,0.35)] transition hover:-translate-y-1">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{agent} Agent</p>
                <p className="text-xl font-semibold mt-2">🟢 Operational</p>
                <p className="text-xs text-slate-500 mt-1">Last action logged within the past day.</p>
              </div>
            ))}
          </div>
          <div className="rounded-[24px] border border-white/10 bg-white/5 backdrop-blur-2xl p-5 shadow-[0_20px_40px_rgba(0,0,0,0.35)]">
            <h2 className="text-xs uppercase tracking-[0.3em] text-slate-400">Platforms</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex justify-between"><span>X</span><span className="text-emerald-400">Connected</span></li>
              <li className="flex justify-between"><span>Discord</span><span className="text-emerald-400">Connected</span></li>
              <li className="flex justify-between"><span>Telegram</span><span className="text-emerald-400">Connected</span></li>
              <li className="flex justify-between text-slate-500"><span>Instagram</span><span>Not connected</span></li>
              <li className="flex justify-between text-slate-500"><span>YouTube</span><span>Not connected</span></li>
              <li className="flex justify-between text-slate-500"><span>Facebook</span><span>Not connected</span></li>
            </ul>
          </div>
        </section>

        <section className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-2xl p-6 shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Latest automations</p>
              <h2 className="text-xl font-semibold">Activity timeline</h2>
            </div>
            <Link href="/logs" className="text-xs text-cyan-300 hover:underline">
              View logs
            </Link>
          </div>
          <div className="space-y-3 text-sm">
            {data.timeline.map((item) => (
              <div key={item.path} className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#070D16]/80 px-4 py-3">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-slate-400 text-xs">{item.snippet || 'No summary available'}</p>
                </div>
                <span className="text-xs text-slate-500">
                  {new Date(item.mtime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function StatusPill({ label, color }: { label: string; color: string }) {
  return (
    <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
      <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
      {label}
    </span>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[20px] border border-white/10 bg-[#070D16]/90 p-4">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{label}</p>
      <p className="text-3xl font-semibold mt-1">{value}</p>
    </div>
  );
}

function UserSlot({ title, status, muted }: { title: string; status: string; muted?: boolean }) {
  return (
    <div
      className={`rounded-[24px] border border-white/10 p-4 transition backdrop-blur hover:-translate-y-1 ${
        muted ? 'text-slate-500 bg-white/5' : 'bg-gradient-to-br from-white/10 to-white/5 text-white'
      }`}
    >
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">User slot</p>
      <p className="text-xl font-semibold mt-1">{title}</p>
      <p className="text-xs text-slate-400 mt-1">{status}</p>
    </div>
  );
}
