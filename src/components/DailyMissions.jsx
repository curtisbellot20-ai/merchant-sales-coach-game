import { useAgent } from '../hooks/useAgent';

export default function DailyMissions() {
  const { agent } = useAgent();
  if (!agent) return null;
  const { missions } = agent.dailyMissions;

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Daily Missions</h3>
        <span className="label-mono">resets tonight</span>
      </div>
      <div className="space-y-3">
        {missions.map((m) => (
          <div key={m.id} className="card2 p-3">
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm ${m.completed ? 'text-green line-through' : 'text-ink'}`}>{m.label}</span>
              <span className="label-mono text-amber">+{m.xp} XP</span>
            </div>
            <div className="h-1.5 rounded-full bg-surface overflow-hidden">
              <div
                className={`h-full transition-all ${m.completed ? 'bg-green' : 'bg-blue'}`}
                style={{ width: `${Math.min(100, (m.progress / m.target) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
