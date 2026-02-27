import './globals.css';
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50">
        <nav className="border-b border-white/5 bg-slate-900/80 backdrop-blur-lg p-4 flex items-center gap-6 text-sm">
          <Link href="/" className="font-semibold">Home</Link>
          <Link href="/automations" className="text-slate-300">Automations</Link>
          <Link href="/logs" className="text-slate-300">Logs</Link>
          <Link href="/users" className="text-slate-300">Users</Link>
          <Link href="/settings" className="text-slate-300">Settings</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
