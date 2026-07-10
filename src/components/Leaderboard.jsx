import { useMemo } from 'react';
import { useAgent } from '../hooks/useAgent';
import { getRank } from '../utils/xp';

function bestRoleplayScore(agent) {
  if (!agent.roleplayHistory.length) return null;
  return Math.max(...agent.roleplayHistory.map((r) => r.overallScore));
}

export default function Leaderboard() {
  const { agents, agent } = useAgent();

  const ranked = useMemo(() => [...agents].sort((a, b) => b.xp - a.xp), [agents]);

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-2xl font-bold mb-1">Leaderboard</h1>
        <p className="text-muted text-sm">Every agent profile created on this device.</p>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left label-mono border-b border-border">
              <th className="p-4">#</th>
              <th className="p-4">Agent</th>
              <th className="p-4">Rank</th>
              <th className="p-4 text-right">XP</th>
              <th className="p-4 text-right">Badges</th>
              <th className="p-4 text-right">Best Roleplay</th>
            </tr>
          </thead>
          <tbody>
            {ranked.map((a, i) => {
              const rank = getRank(a.xp);
              const best = bestRoleplayScore(a);
              const isYou = agent?.id === a.id;
              return (
                <tr key={a.id} className={`border-b border-border last:border-0 ${isYou ? 'bg-green/5' : ''}`}>
                  <td className="p-4 num-mono">{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</td>
                  <td className="p-4 font-medium">
                    {a.name} {isYou && <span className="label-mono text-green">(you)</span>}
                  </td>
                  <td className="p-4 text-muted">{rank.title}</td>
                  <td className="p-4 text-right num-mono font-semibold">{a.xp.toLocaleString()}</td>
                  <td className="p-4 text-right num-mono">{a.badges.length}</td>
                  <td className="p-4 text-right num-mono">{best != null ? best : '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
