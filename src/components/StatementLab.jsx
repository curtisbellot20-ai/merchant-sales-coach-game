import { useEffect, useRef, useState } from 'react';
import { useAgent } from '../hooks/useAgent';
import { useStatementDrill } from '../hooks/useStatement';
import { junkFeeTotal } from '../utils/statements';
import XPToast from './XPToast';

const TYPE_META = {
  tiered: { label: 'Tiered Pricing', color: 'amber', icon: '📊' },
  ixplus: { label: 'Interchange-Plus', color: 'blue', icon: '➕' },
  flatrate: { label: 'Flat Rate', color: 'purple', icon: '🟪' },
};

const FIELD_LABELS = {
  effectiveRate: 'Effective Rate (%)',
  markupBps: 'Markup (bps)',
  monthlySavings: 'Monthly Savings vs Jadapay ($)',
  annualSavings: 'Annual Savings ($)',
};

function money(n) {
  return `$${Number(n).toLocaleString(undefined, { maximumFractionDigits: 2, minimumFractionDigits: 2 })}`;
}

function StatementCard({ statement }) {
  return (
    <div className="card2 p-5 font-mono text-sm">
      <div className="flex justify-between mb-3 pb-3 border-b border-border">
        <div>
          <p className="font-sans font-bold text-base">{statement.businessName}</p>
          <p className="text-muted text-xs capitalize">{statement.businessType} business</p>
        </div>
        <div className="text-right">
          <p className="text-muted text-xs">Monthly Volume</p>
          <p className="font-bold">{money(statement.volume)}</p>
        </div>
      </div>

      {statement.type === 'tiered' && (
        <div className="space-y-1 mb-3">
          {statement.tiers.map((t) => (
            <div key={t.label} className="flex justify-between">
              <span>{t.label} ({t.pct}% · {t.rate}%)</span>
              <span>{money(t.fees)}</span>
            </div>
          ))}
          <div className="flex justify-between">
            <span>Per-Txn Fee ({statement.numTransactions} txns × ${statement.perTxnFee})</span>
            <span>{money(statement.txnFees)}</span>
          </div>
        </div>
      )}

      {statement.type === 'ixplus' && (
        <div className="space-y-1 mb-3">
          <div className="flex justify-between">
            <span>Interchange (~{statement.interchangePct}%)</span>
            <span>{money(statement.interchangeFees)}</span>
          </div>
          <div className="flex justify-between">
            <span>Processor Markup ({statement.markupPct}%)</span>
            <span>{money(statement.markupFees)}</span>
          </div>
          <div className="flex justify-between">
            <span>Per-Txn Fee ({statement.numTransactions} txns × ${statement.perTxnFee})</span>
            <span>{money(statement.txnFees)}</span>
          </div>
          <div className="flex justify-between">
            <span>Monthly Account Fee</span>
            <span>{money(statement.monthlyFee)}</span>
          </div>
        </div>
      )}

      {statement.type === 'flatrate' && (
        <div className="space-y-1 mb-3">
          <div className="flex justify-between">
            <span>{statement.processorName} Rate ({statement.advertisedRate}%)</span>
            <span>{money(statement.percentFees)}</span>
          </div>
          <div className="flex justify-between">
            <span>Per-Txn Fee ({statement.numTransactions} txns × ${statement.perTxnFee})</span>
            <span>{money(statement.txnFees)}</span>
          </div>
        </div>
      )}

      {statement.junkFees?.length > 0 && (
        <div className="space-y-1 mb-3 pt-3 border-t border-border">
          <p className="text-red text-xs mb-1">Additional Fees</p>
          {statement.junkFees.map((f) => (
            <div key={f.label} className="flex justify-between text-red">
              <span>{f.label}</span>
              <span>{money(f.amount)}</span>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-between pt-3 border-t border-border font-bold font-sans text-base">
        <span>Total Fees</span>
        <span>{money(statement.totalFees)}</span>
      </div>
    </div>
  );
}

function AnswerForm({ answerKey, onSubmit }) {
  const fields = Object.keys(answerKey).filter((k) => k !== 'model');
  const [model, setModel] = useState('');
  const [values, setValues] = useState({});

  const canSubmit = model && fields.every((f) => values[f] !== undefined && values[f] !== '');

  return (
    <div className="card p-5 mt-4">
      <p className="label-mono mb-2">What pricing model is this?</p>
      <div className="flex gap-2 mb-4 flex-wrap">
        {['Tiered', 'Interchange-Plus', 'Flat Rate'].map((m) => (
          <button
            key={m}
            onClick={() => setModel(m)}
            className={`px-3 py-2 rounded-lg border text-sm ${model === m ? 'bg-green text-bg border-green' : 'bg-surface2 border-border'}`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {fields.map((f) => (
          <div key={f}>
            <label className="text-xs text-muted block mb-1">{FIELD_LABELS[f]}</label>
            <input
              type="number"
              step="0.01"
              value={values[f] ?? ''}
              onChange={(e) => setValues((v) => ({ ...v, [f]: e.target.value }))}
              className="w-full bg-surface2 border border-border rounded-lg px-3 py-2 outline-none focus:border-green num-mono"
            />
          </div>
        ))}
      </div>

      <button
        disabled={!canSubmit}
        onClick={() => onSubmit({ model, ...values })}
        className="btn-primary w-full mt-5"
      >
        Check Answers
      </button>
    </div>
  );
}

function FeedbackPanel({ answerKey, fieldResults, statement }) {
  const fields = Object.keys(answerKey).filter((k) => k !== 'model');
  return (
    <div className="card p-5 mt-4">
      <p className="font-semibold mb-3">Correct Answers</p>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted">Pricing Model</span>
          <span className={fieldResults.model ? 'text-green' : 'text-red'}>{answerKey.model}</span>
        </div>
        {fields.map((f) => (
          <div key={f} className="flex justify-between">
            <span className="text-muted">{FIELD_LABELS[f]}</span>
            <span className={fieldResults[f] ? 'text-green' : 'text-red'}>
              {f === 'markupBps' ? `${answerKey[f]} bps` : f === 'effectiveRate' ? `${answerKey[f]}%` : money(answerKey[f])}
            </span>
          </div>
        ))}
        {statement.junkFees?.length > 0 && (
          <div className="flex justify-between pt-2 border-t border-border">
            <span className="text-muted">Total Junk Fees</span>
            <span>{money(junkFeeTotal(statement))}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function PitchBuilder({ statement, answerKey }) {
  const pitch = `Right now you're processing ${money(statement.volume)} a month at a true effective rate of ${answerKey.effectiveRate}% — that's ${money(statement.totalFees)} in fees every single month. With Jadapay, you'd save roughly ${money(answerKey.monthlySavings)} a month, or about ${money(answerKey.annualSavings)} a year, with no long-term contract.`;

  const speak = () => {
    if (!('speechSynthesis' in window)) return;
    const utter = new SpeechSynthesisUtterance(pitch);
    window.speechSynthesis.speak(utter);
  };

  const download = () => {
    const blob = new Blob([pitch], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${statement.businessName.replace(/\s+/g, '-').toLowerCase()}-pitch.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="card p-5 mt-4 border-l-4 border-l-green">
      <p className="label-mono mb-2">Your Pitch</p>
      <p className="text-sm leading-relaxed mb-4">{pitch}</p>
      <div className="flex gap-2">
        <button onClick={speak} className="btn-secondary text-sm">🔊 Read Aloud</button>
        <button onClick={download} className="btn-secondary text-sm">⬇ Download Pitch</button>
      </div>
    </div>
  );
}

function StandardDrill({ type, onFinish }) {
  const drill = useStatementDrill(type, 5);
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (answers) => {
    const record = drill.submitAnswers(answers);
    setSubmitted(record);
  };

  const handleNext = () => {
    setSubmitted(null);
    drill.next();
  };

  useEffect(() => {
    if (drill.finished) onFinish(drill.overallAccuracy);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drill.finished]);

  if (drill.finished) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="label-mono">
          Statement {drill.index + 1}/{drill.total}
        </span>
        <span className={`label-mono ${TYPE_META[type].color === 'amber' ? 'text-amber' : TYPE_META[type].color === 'blue' ? 'text-blue' : 'text-purple'}`}>
          {TYPE_META[type].icon} {TYPE_META[type].label}
        </span>
      </div>
      <StatementCard statement={drill.current} />
      {!submitted && <AnswerForm key={drill.index} answerKey={drill.answerKey} onSubmit={handleSubmit} />}
      {submitted && (
        <>
          <FeedbackPanel answerKey={drill.answerKey} fieldResults={submitted.fieldResults} statement={drill.current} />
          <PitchBuilder statement={drill.current} answerKey={drill.answerKey} />
          <button className="btn-primary w-full mt-4" onClick={handleNext}>
            {drill.index + 1 >= drill.total ? 'Finish Drill' : 'Next Statement'}
          </button>
        </>
      )}
    </div>
  );
}

function SpeedDrillMode({ onFinish, onExit }) {
  const typeChoices = ['tiered', 'ixplus', 'flatrate'];
  const [type] = useState(() => typeChoices[Math.floor(Math.random() * typeChoices.length)]);
  const drill = useStatementDrill(type, 1);
  const [timeLeft, setTimeLeft] = useState(60);
  const [running, setRunning] = useState(true);
  const [submitted, setSubmitted] = useState(null);
  const startRef = useRef(Date.now());

  useEffect(() => {
    if (!running) return;
    if (timeLeft <= 0) {
      setRunning(false);
      setSubmitted({ correctFields: 0, totalFields: 1, accuracy: 0, fieldResults: {}, timedOut: true });
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, running]);

  const handleSubmit = (answers) => {
    const record = drill.submitAnswers(answers);
    setRunning(false);
    setSubmitted(record);
  };

  const elapsed = Math.round((Date.now() - startRef.current) / 1000);

  useEffect(() => {
    if (submitted) {
      onFinish({ accuracy: submitted.accuracy, timeSeconds: submitted.timedOut ? null : elapsed });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted]);

  if (submitted) {
    return (
      <div className="card p-8 text-center">
        <p className="text-4xl mb-3">{submitted.timedOut ? '⏱️' : submitted.accuracy >= 80 ? '⚡' : '📊'}</p>
        <h2 className="text-xl font-bold mb-1">{submitted.timedOut ? "Time's up!" : 'Drill Complete'}</h2>
        <p className="text-muted mb-4">{submitted.accuracy}% accuracy{!submitted.timedOut && ` in ${elapsed}s`}</p>
        <button className="btn-primary" onClick={onExit}>
          Back to Statement Lab
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="label-mono">Speed Drill</span>
        <span className={`num-mono text-xl font-bold ${timeLeft <= 10 ? 'text-red' : 'text-ink'}`}>{timeLeft}s</span>
      </div>
      <StatementCard statement={drill.current} />
      <AnswerForm answerKey={drill.answerKey} onSubmit={handleSubmit} />
    </div>
  );
}

export default function StatementLab() {
  const { agent, recordStatementDrill } = useAgent();
  const [mode, setMode] = useState(null); // 'tiered' | 'ixplus' | 'flatrate' | 'speed'
  const [toastTrigger, setToastTrigger] = useState(0);
  const [resultBanner, setResultBanner] = useState(null);

  if (!agent) return null;

  const handleStandardFinish = (accuracy) => {
    recordStatementDrill({ type: mode, accuracy });
    setToastTrigger((t) => t + 1);
    setResultBanner({ accuracy });
    setMode(null);
  };

  const handleSpeedFinish = ({ accuracy, timeSeconds }) => {
    recordStatementDrill({ type: 'speed', accuracy, timeSeconds });
    setToastTrigger((t) => t + 1);
    setResultBanner({ accuracy, timeSeconds });
  };

  if (!mode) {
    return (
      <div className="space-y-6 pb-10">
        <XPToast trigger={toastTrigger} amount={150} />
        <div>
          <h1 className="text-2xl font-bold mb-1">Statement Lab</h1>
          <p className="text-muted text-sm">Read real-feeling statements, calculate the numbers, build the pitch.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(TYPE_META).map(([key, meta]) => (
            <button key={key} onClick={() => { setMode(key); setResultBanner(null); }} className="card p-5 text-left hover:border-muted">
              <span className="text-3xl mb-2 block">{meta.icon}</span>
              <p className="font-bold mb-1">{meta.label}</p>
              <p className="text-xs text-muted">5-statement drill</p>
            </button>
          ))}
          <button onClick={() => { setMode('speed'); setResultBanner(null); }} className="card p-5 text-left border-red hover:shadow-glowRed">
            <span className="text-3xl mb-2 block">⚡</span>
            <p className="font-bold mb-1">Speed Drill</p>
            <p className="text-xs text-muted">60 second countdown</p>
          </button>
        </div>

        {agent.speedDrillBestTime != null && (
          <div className="card p-4">
            <p className="label-mono">Your best speed drill time</p>
            <p className="text-2xl font-bold num-mono text-amber">{agent.speedDrillBestTime}s</p>
          </div>
        )}

        {resultBanner && (
          <div className="card p-4 border-l-4 border-l-green">
            <p className="font-semibold">
              Drill complete — {resultBanner.accuracy}% accuracy{resultBanner.timeSeconds != null && ` in ${resultBanner.timeSeconds}s`}
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto pb-10">
      <XPToast trigger={toastTrigger} amount={150} />
      <button onClick={() => setMode(null)} className="text-muted hover:text-ink text-sm mb-4 inline-block">
        ← Statement Lab
      </button>
      {mode === 'speed' ? (
        <SpeedDrillMode onFinish={handleSpeedFinish} onExit={() => setMode(null)} />
      ) : (
        <StandardDrill type={mode} onFinish={handleStandardFinish} />
      )}
    </div>
  );
}
