import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const RANK_COLOR = {
  Rookie: 'text-muted',
  Developing: 'text-amber',
  Solid: 'text-blue',
  Advanced: 'text-purple',
  Elite: 'text-green',
};

function AnimatedNumber({ value }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let frame;
    const start = performance.now();
    const duration = 900;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      setDisplay(Math.round(progress * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <>{display}</>;
}

function CategoryBar({ label, value }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-muted">{label}</span>
        <span className="num-mono font-semibold">{value}</span>
      </div>
      <div className="h-2 rounded-full bg-surface2 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-blue to-green"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.7 }}
        />
      </div>
    </div>
  );
}

export default function CoachingReport({ coaching, scenario, onExit }) {
  const rankColor = RANK_COLOR[coaching.rank] || 'text-ink';

  return (
    <div className="max-w-3xl mx-auto pb-10 space-y-6">
      <div className="card p-8 text-center">
        <p className="label-mono mb-1">Coaching Report · {scenario.name}</p>
        <p className={`text-6xl font-bold num-mono ${rankColor}`}>
          <AnimatedNumber value={coaching.overallScore} />
        </p>
        <p className={`font-semibold text-lg mt-1 ${rankColor}`}>{coaching.rank}</p>
        <p className="text-muted text-sm mt-2 max-w-md mx-auto">{coaching.verdict}</p>
      </div>

      <div className="card p-6">
        <h3 className="font-semibold mb-4">Category Scores</h3>
        <div className="space-y-4">
          <CategoryBar label="Rapport" value={coaching.categoryScores.rapport} />
          <CategoryBar label="Opening" value={coaching.categoryScores.opening} />
          <CategoryBar label="Objection Handling" value={coaching.categoryScores.objectionHandling} />
          <CategoryBar label="Product Knowledge" value={coaching.categoryScores.productKnowledge} />
          <CategoryBar label="Closing" value={coaching.categoryScores.closing} />
        </div>
      </div>

      {coaching.mvpMoment && (
        <div className="card p-6 border-l-4 border-l-green">
          <p className="label-mono text-green mb-2">MVP Moment</p>
          <p className="italic mb-2">"{coaching.mvpMoment.quote}"</p>
          <p className="text-sm text-muted">{coaching.mvpMoment.why}</p>
        </div>
      )}

      {coaching.exchanges?.length > 0 && (
        <div className="card p-6">
          <h3 className="font-semibold mb-4">Exchange-by-Exchange Breakdown</h3>
          <div className="space-y-4">
            {coaching.exchanges.map((ex, i) => (
              <div key={i} className="card2 p-4">
                <div className="flex justify-between items-start mb-2">
                  <span className="label-mono">Turn {ex.turn}</span>
                  <span className="num-mono font-semibold text-blue">{ex.score}/100</span>
                </div>
                <p className="text-sm mb-3">"{ex.agentSaid}"</p>
                {ex.positives?.length > 0 && (
                  <div className="mb-2">
                    {ex.positives.map((p, j) => (
                      <p key={j} className="text-sm text-green">✓ {p}</p>
                    ))}
                  </div>
                )}
                {ex.improvements?.length > 0 && (
                  <div className="mb-2">
                    {ex.improvements.map((imp, j) => (
                      <p key={j} className="text-sm text-amber">△ {imp}</p>
                    ))}
                  </div>
                )}
                {ex.upgradedVersion && (
                  <div className="mt-2 bg-surface rounded-lg p-3 border border-border">
                    <p className="label-mono mb-1">Upgraded version</p>
                    <p className="text-sm">{ex.upgradedVersion}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {coaching.top3Improvements?.length > 0 && (
        <div className="card p-6">
          <h3 className="font-semibold mb-3">Top 3 Improvements</h3>
          <ol className="space-y-2 list-decimal list-inside text-sm">
            {coaching.top3Improvements.map((imp, i) => (
              <li key={i}>{imp}</li>
            ))}
          </ol>
        </div>
      )}

      {coaching.closingThought && (
        <div className="card2 p-5 text-center italic text-sm text-muted">"{coaching.closingThought}"</div>
      )}

      <div className="text-center">
        <button className="btn-primary" onClick={onExit}>
          Back to Scenarios
        </button>
      </div>
    </div>
  );
}
