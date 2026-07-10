import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SCENARIOS, QUICK_OPENERS } from '../data/scenarios';
import { useRoleplay } from '../hooks/useRoleplay';
import { useAgent } from '../hooks/useAgent';
import CoachingReport from './CoachingReport';

const DIFFICULTY_BADGE = {
  Medium: 'bg-amber/15 text-amber',
  Hard: 'bg-blue/15 text-blue',
  Brutal: 'bg-red/15 text-red',
};

export default function RoleplayArena() {
  const { scenarioId } = useParams();
  const navigate = useNavigate();
  const { recordRoleplay, bumpMissionProgress } = useAgent();
  const scenario = SCENARIOS.find((s) => s.id === Number(scenarioId));
  const { messages, sending, error, sendMessage, coaching, coachingLoading, coachingError, runCoaching, exchangeCount } =
    useRoleplay(scenario);
  const [input, setInput] = useState('');
  const [started, setStarted] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, coachingLoading]);

  if (!scenario) return null;

  const handleSend = (text) => {
    setStarted(true);
    sendMessage(text);
    setInput('');
  };

  const handleEndRoleplay = async () => {
    const result = await runCoaching();
    if (result) {
      recordRoleplay(scenario, result);
      bumpMissionProgress('roleplay-any', 1);
      if (scenario.difficulty === 'Hard' || scenario.difficulty === 'Brutal') {
        bumpMissionProgress('roleplay-hard', 1);
      }
    }
  };

  if (coaching) {
    return <CoachingReport coaching={coaching} scenario={scenario} onExit={() => navigate('/roleplay')} />;
  }

  return (
    <div className="max-w-3xl mx-auto pb-10">
      <button onClick={() => navigate('/roleplay')} className="text-muted hover:text-ink text-sm mb-4 inline-block">
        ← All Scenarios
      </button>

      <div className="card p-5 mb-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-bold text-lg">{scenario.name}</h2>
          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${DIFFICULTY_BADGE[scenario.difficulty]}`}>
            {scenario.difficulty}
          </span>
        </div>
        <p className="text-sm text-muted mb-2">
          {scenario.business} · {scenario.owner} · {scenario.volume} volume · {scenario.currentFees} in fees ·{' '}
          {scenario.processor}
        </p>
        <p className="text-sm text-ink/80 italic">"{scenario.personality}"</p>
      </div>

      {!import.meta.env.VITE_ANTHROPIC_API_KEY && (
        <div className="card2 p-4 mb-4 border-l-4 border-l-amber">
          <p className="text-sm">
            <strong>No API key set.</strong> Add <code className="num-mono">VITE_ANTHROPIC_API_KEY</code> to your{' '}
            <code className="num-mono">.env</code> file to enable live AI roleplay.
          </p>
        </div>
      )}

      <div className="card p-4 mb-4 min-h-[320px] max-h-[50vh] overflow-y-auto flex flex-col gap-3">
        {messages.length === 0 && (
          <div className="flex-1 flex items-center justify-center text-center text-muted text-sm px-8">
            Open with your approach. {scenario.owner} is about to react exactly like a real owner would.
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                m.role === 'user' ? 'bg-green text-bg rounded-br-sm' : 'bg-surface2 text-ink rounded-bl-sm'
              }`}
            >
              {m.role === 'assistant' && <p className="label-mono !text-muted/70 mb-1">{scenario.owner}</p>}
              {m.content}
            </div>
          </div>
        ))}
        {sending && (
          <div className="flex justify-start">
            <div className="bg-surface2 px-4 py-2.5 rounded-2xl rounded-bl-sm text-muted text-sm animate-pulse">
              {scenario.owner} is typing...
            </div>
          </div>
        )}
        {error && <p className="text-red text-sm text-center">{error}</p>}
        <div ref={bottomRef} />
      </div>

      {!started && (
        <div className="flex flex-wrap gap-2 mb-3">
          {QUICK_OPENERS.map((opener, i) => (
            <button key={i} onClick={() => handleSend(opener)} className="card2 px-3 py-2 text-xs text-left hover:border-muted">
              {opener}
            </button>
          ))}
        </div>
      )}

      <div className="flex gap-2 mb-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && input.trim() && handleSend(input)}
          placeholder="Type what you'd actually say..."
          className="flex-1 bg-surface2 border border-border rounded-xl px-4 py-3 outline-none focus:border-green"
          disabled={sending}
        />
        <button className="btn-primary" disabled={sending || !input.trim()} onClick={() => handleSend(input)}>
          Send
        </button>
      </div>

      {exchangeCount >= 1 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <button className="btn-danger" disabled={coachingLoading} onClick={handleEndRoleplay}>
            {coachingLoading ? 'Generating coaching report...' : 'End Roleplay & Get Coaching'}
          </button>
          {exchangeCount >= 5 && <p className="label-mono mt-2">You've hit 5+ exchanges — great spot to wrap up.</p>}
          {coachingError && <p className="text-red text-sm mt-2">{coachingError}</p>}
        </motion.div>
      )}
    </div>
  );
}
