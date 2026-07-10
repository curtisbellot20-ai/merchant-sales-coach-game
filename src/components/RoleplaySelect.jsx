import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SCENARIOS } from '../data/scenarios';
import { useAgent } from '../hooks/useAgent';

const COLOR_CLASSES = {
  green: { border: 'border-green', text: 'text-green', bg: 'bg-green/10' },
  blue: { border: 'border-blue', text: 'text-blue', bg: 'bg-blue/10' },
  purple: { border: 'border-purple', text: 'text-purple', bg: 'bg-purple/10' },
  amber: { border: 'border-amber', text: 'text-amber', bg: 'bg-amber/10' },
  red: { border: 'border-red', text: 'text-red', bg: 'bg-red/10' },
};

const DIFFICULTY_BADGE = {
  Medium: 'bg-amber/15 text-amber',
  Hard: 'bg-blue/15 text-blue',
  Brutal: 'bg-red/15 text-red',
};

export default function RoleplaySelect() {
  const navigate = useNavigate();
  const { agent } = useAgent();
  const completedIds = new Set((agent?.roleplayHistory || []).map((r) => r.scenarioId));

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-2xl font-bold mb-1">Roleplay Arena</h1>
        <p className="text-muted text-sm">
          Talk live with an AI-powered business owner. Stay sharp — they react to exactly what you say.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SCENARIOS.map((s) => {
          const colors = COLOR_CLASSES[s.color];
          const done = completedIds.has(s.id);
          return (
            <motion.button
              key={s.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/roleplay/${s.id}`)}
              className={`card p-5 text-left border ${colors.border} hover:shadow-lg transition-all relative`}
            >
              {done && <span className="absolute top-4 right-4 text-lg">✅</span>}
              <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold mb-3 ${DIFFICULTY_BADGE[s.difficulty]}`}>
                {s.difficulty}
              </span>
              <h3 className="font-bold mb-1">{s.name}</h3>
              <p className="text-sm text-muted mb-3">
                {s.business} · {s.owner}
              </p>
              <div className="space-y-1 label-mono">
                <p>Volume: <span className="text-ink">{s.volume}</span></p>
                <p>Current fees: <span className="text-ink">{s.currentFees}</span></p>
                <p>Processor: <span className="text-ink">{s.processor}</span></p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
