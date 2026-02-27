import Link from 'next/link';

const toggles = [
  { id: 'x_auto', label: 'X Automation (3 posts/day)', status: 'ON' },
  { id: 'x_engagement', label: 'X Ambient Engagement', status: 'ON' },
  { id: 'discord_daily', label: 'Discord Daily Prompt', status: 'OFF' },
  { id: 'research_drops', label: 'Research Agent Drops', status: 'PAUSED' },
  { id: 'telegram_checkins', label: 'Telegram Check-ins', status: 'ON' },
];

export default function AutomationsPage() {
  return (
    <div className="p-6 space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Automations</h1>
        <p className="text-sm text-slate-400">Manage live bots and schedules</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {toggles.map((item) => (
          <div key={item.id} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-slate-400">Last change: 6h ago</p>
              </div>
              <button className={`px-3 py-1 rounded-full text-xs ${
                item.status === 'ON' ? 'bg-emerald-400 text-slate-900' :
                item.status === 'OFF' ? 'bg-slate-700 text-slate-300' : 'bg-amber-400 text-slate-900'
              }`}>
                {item.status}
              </button>
            </div>
            <div className="mt-4 flex gap-2 text-xs">
              <Link href="#" className="px-3 py-1 rounded-lg border border-white/10 hover:bg-white/5">Run Test</Link>
              <Link href="#" className="px-3 py-1 rounded-lg border border-white/10 hover:bg-white/5">View Logs</Link>
              <Link href="#" className="px-3 py-1 rounded-lg border border-white/10 hover:bg-white/5">Dry Run</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
