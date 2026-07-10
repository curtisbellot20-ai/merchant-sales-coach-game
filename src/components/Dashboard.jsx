import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAgent } from '../hooks/useAgent';
import { PILLARS } from '../data/lessons';
import { BADGES } from '../data/badges';
import { getRank } from '../utils/xp';
import DailyMissions from './DailyMissions';
import AgentNotes from './AgentNotes';

const CHART_COLORS = { green: '#00E5A0', blue: '#4D8EFF', amber: '#FFB800' };

export default function Dashboard() {
  const { agent } = useAgent();
  const navigate = useNavigate();

  const pillarChartData = useMemo(
    () =>
      PILLARS.map((p) => ({
        name: p.name.split(' ')[0],
        accuracy: agent.pillarProgress[p.id]?.quizBestScore || 0,
      })),
    [agent]
  );

  const roleplayChartData = useMemo(
    () =>
      agent.roleplayHistory.map((r, i) => ({
        name: `#${i + 1}`,
        score: r.overallScore,
      })),
    [agent]
  );

  const xpChartData = useMemo(() => {
    let cumulative = 0;
    return agent.xpLog.map((entry, i) => {
      cumulative += entry.amount;
      return { name: `${i + 1}`, xp: cumulative };
    });
  }, [agent]);

  if (!agent) return null;

  const rank = getRank(agent.xp);

  return (
    <div className="space-y-6 pb-10">
      <div className="card p-6 flex flex-wrap items-center gap-6 justify-between">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green to-blue flex items-center justify-center text-2xl font-bold text-bg">
            {agent.name.slice(0, 1).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{agent.name}</h1>
            <p className="text-muted text-sm">
              {rank.title} · {agent.xp.toLocaleString()} XP · 🔥 {agent.streak} day streak
            </p>
          </div>
        </div>
        <button className="btn-primary" onClick={() => navigate('/academy')}>
          Continue Training
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total XP', value: agent.xp.toLocaleString(), color: 'text-green' },
          { label: 'Badges Earned', value: `${agent.badges.length}/${BADGES.length}`, color: 'text-amber' },
          { label: 'Roleplays Done', value: agent.roleplayHistory.length, color: 'text-blue' },
          { label: 'Statement Drills', value: agent.statementDrillHistory.length, color: 'text-purple' },
        ].map((stat) => (
          <div key={stat.label} className="card p-4">
            <p className="label-mono mb-1">{stat.label}</p>
            <p className={`text-2xl font-bold num-mono ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="card p-5">
            <h3 className="font-semibold mb-4">Quiz Accuracy by Pillar</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={pillarChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2A2D38" />
                <XAxis dataKey="name" stroke="#7A7F94" fontSize={12} />
                <YAxis stroke="#7A7F94" fontSize={12} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: '#181A20', border: '1px solid #2A2D38', borderRadius: 8 }} />
                <Bar dataKey="accuracy" fill={CHART_COLORS.green} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {roleplayChartData.length > 0 && (
            <div className="card p-5">
              <h3 className="font-semibold mb-4">Roleplay Scores Over Time</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={roleplayChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2A2D38" />
                  <XAxis dataKey="name" stroke="#7A7F94" fontSize={12} />
                  <YAxis stroke="#7A7F94" fontSize={12} domain={[0, 100]} />
                  <Tooltip contentStyle={{ background: '#181A20', border: '1px solid #2A2D38', borderRadius: 8 }} />
                  <Line type="monotone" dataKey="score" stroke={CHART_COLORS.blue} strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {xpChartData.length > 1 && (
            <div className="card p-5">
              <h3 className="font-semibold mb-4">XP Earned This Session</h3>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={xpChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2A2D38" />
                  <XAxis dataKey="name" stroke="#7A7F94" fontSize={12} />
                  <YAxis stroke="#7A7F94" fontSize={12} />
                  <Tooltip contentStyle={{ background: '#181A20', border: '1px solid #2A2D38', borderRadius: 8 }} />
                  <Line type="monotone" dataKey="xp" stroke={CHART_COLORS.amber} strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          <div className="card p-5">
            <h3 className="font-semibold mb-4">Badges</h3>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
              {BADGES.map((b) => {
                const earned = agent.badges.includes(b.id);
                return (
                  <div
                    key={b.id}
                    title={b.description}
                    className={`card2 p-3 flex flex-col items-center text-center gap-1 ${earned ? '' : 'opacity-30 grayscale'}`}
                  >
                    <span className="text-2xl">{b.icon}</span>
                    <span className="text-xs font-medium">{b.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <DailyMissions />
          <AgentNotes />
        </div>
      </div>
    </div>
  );
}
