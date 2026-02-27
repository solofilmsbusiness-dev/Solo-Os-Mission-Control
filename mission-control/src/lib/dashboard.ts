import fs from 'fs';
import path from 'path';

const WORKSPACE = path.resolve(process.env.HOME || '', '.openclaw', 'workspace');
const EXPORTS_DIR = path.join(WORKSPACE, 'exports');
const STATE_FILE = path.join(WORKSPACE, 'STATE_SYSTEM.md');
const COST_LEDGER = path.join(WORKSPACE, 'COST_LEDGER.md');

const startOfDay = () => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
};

function safeRead(filePath: string) {
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch {
    return '';
  }
}

function ensureCostLedger() {
  if (!fs.existsSync(COST_LEDGER)) {
    fs.writeFileSync(COST_LEDGER, '# COST LEDGER\n');
  }
}

export type TimelineEntry = {
  name: string;
  snippet: string;
  mtime: number;
  path: string;
};

export type DashboardData = {
  spendToday: number;
  postsToday: number;
  repliesToday: number;
  discordPosts: number;
  tokensIn: number;
  tokensOut: number;
  timeline: TimelineEntry[];
};

export function loadDashboardData(): DashboardData {
  ensureCostLedger();
  const start = startOfDay().getTime();
  let spendToday = 0;
  const ledger = safeRead(COST_LEDGER).split('\n');
  ledger.forEach((line) => {
    if (!line.trim()) return;
    const [datePart, amountPart] = line.split('|').map((chunk) => chunk.trim());
    const date = Date.parse(datePart || '');
    const amount = parseFloat(amountPart || '0');
    if (!Number.isNaN(date) && date >= start) {
      spendToday += Number.isFinite(amount) ? amount : 0;
    }
  });

  let postsToday = 0;
  let repliesToday = 0;
  let discordPosts = 0;
  if (fs.existsSync(EXPORTS_DIR)) {
    const files = fs.readdirSync(EXPORTS_DIR);
    files.forEach((file) => {
      const full = path.join(EXPORTS_DIR, file);
      const stat = fs.statSync(full);
      if (stat.mtime.getTime() < start) return;
      if (file.startsWith('twitter_live_')) postsToday += 1;
      if (file.startsWith('x_engagement_proof_')) repliesToday += 1;
      if (file.includes('learning-center')) discordPosts += 1;
    });
  }

  const tokensIn = Math.round(postsToday * 600 + repliesToday * 300);
  const tokensOut = Math.round(postsToday * 200 + repliesToday * 150);

  const timeline: TimelineEntry[] = [];
  if (fs.existsSync(EXPORTS_DIR)) {
    const files = fs
      .readdirSync(EXPORTS_DIR)
      .map((name) => ({
        name,
        path: path.join(EXPORTS_DIR, name),
        mtime: fs.statSync(path.join(EXPORTS_DIR, name)).mtime.getTime(),
      }))
      .sort((a, b) => b.mtime - a.mtime)
      .slice(0, 20);
    files.forEach((file) => {
      const snippet = safeRead(file.path).split('\n')[0]?.slice(0, 80) || '';
      timeline.push({ name: file.name, snippet, mtime: file.mtime, path: file.path });
    });
  }

  return {
    spendToday,
    postsToday,
    repliesToday,
    discordPosts,
    tokensIn,
    tokensOut,
    timeline,
  };
}
