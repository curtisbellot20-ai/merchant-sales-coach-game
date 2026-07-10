import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAgent } from '../hooks/useAgent';
import { getRank, getRankProgress, getNextRank } from '../utils/xp';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: '🏠' },
  { to: '/academy', label: 'Academy Map', icon: '🗺️' },
  { to: '/roleplay', label: 'Roleplay', icon: '🎭' },
  { to: '/statement-lab', label: 'Statement Lab', icon: '🧾' },
  { to: '/leaderboard', label: 'Leaderboard', icon: '🏆' },
];

function Hearts({ count }) {
  return (
    <div className="flex gap-0.5">
      {[0, 1, 2].map((i) => (
        <span key={i} className={`text-lg ${i < count ? 'opacity-100' : 'opacity-25'}`}>
          ❤️
        </span>
      ))}
    </div>
  );
}

export default function HUD() {
  const { agent, agents, switchAgent } = useAgent();
  const navigate = useNavigate();

  if (!agent) return <Outlet />;

  const rank = getRank(agent.xp);
  const nextRank = getNextRank(agent.xp);
  const progress = getRankProgress(agent.xp);

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4 flex-wrap">
          <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 shrink-0">
            <span className="text-xl">🎓</span>
            <span className="font-bold hidden sm:inline">Jadapay Academy</span>
          </button>

          <div className="flex-1 min-w-[140px]">
            <div className="flex items-center justify-between mb-1">
              <span className="label-mono text-green">{rank.title}</span>
              <span className="label-mono">
                {agent.xp.toLocaleString()} XP{nextRank ? ` / ${nextRank.min.toLocaleString()}` : ''}
              </span>
            </div>
            <div className="h-2 rounded-full bg-surface2 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-green to-blue"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, progress * 100)}%` }}
                transition={{ duration: 0.6 }}
              />
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Hearts count={agent.hearts} />
            <div className="flex items-center gap-1 font-mono text-amber">
              <span>🔥</span>
              <span>{agent.streak}</span>
            </div>
            {agents.length > 1 && (
              <select
                value={agent.id}
                onChange={(e) => switchAgent(e.target.value)}
                className="bg-surface2 border border-border rounded-lg px-2 py-1 text-sm outline-none"
              >
                {agents.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        <nav className="max-w-6xl mx-auto px-4 pb-2 flex gap-1 overflow-x-auto">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                  isActive ? 'bg-green/15 text-green' : 'text-muted hover:text-ink hover:bg-surface2'
                }`
              }
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
