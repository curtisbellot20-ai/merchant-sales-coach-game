import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAgent } from '../hooks/useAgent';
import { PILLARS, LESSONS } from '../data/lessons';
import XPToast from './XPToast';

function renderBody(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="text-ink font-semibold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

function BpsCalculator() {
  const [volume, setVolume] = useState(25000);
  const [bps, setBps] = useState(40);
  const dollars = ((volume * bps) / 10000).toFixed(2);

  return (
    <div className="card2 p-4 mt-4">
      <p className="label-mono mb-3">Basis Point Calculator</p>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="text-xs text-muted block mb-1">Monthly Volume ($)</label>
          <input
            type="number"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value) || 0)}
            className="w-full bg-surface border border-border rounded-lg px-3 py-2 outline-none focus:border-green num-mono"
          />
        </div>
        <div>
          <label className="text-xs text-muted block mb-1">Markup (bps)</label>
          <input
            type="number"
            value={bps}
            onChange={(e) => setBps(Number(e.target.value) || 0)}
            className="w-full bg-surface border border-border rounded-lg px-3 py-2 outline-none focus:border-green num-mono"
          />
        </div>
      </div>
      <div className="text-center">
        <p className="label-mono">Monthly markup in dollars</p>
        <p className="text-3xl font-bold text-green num-mono">${dollars}</p>
      </div>
    </div>
  );
}

export default function LessonSlide() {
  const { pillarId } = useParams();
  const navigate = useNavigate();
  const { agent, completeSlide } = useAgent();
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState(0);

  const pillar = PILLARS.find((p) => p.id === pillarId);
  const slides = LESSONS[pillarId] || [];

  if (!agent || !pillar) return null;

  const slide = slides[index];
  const isLast = index === slides.length - 1;

  const handleContinue = () => {
    completeSlide(pillarId, index);
    setToast((t) => t + 1);
    if (isLast) {
      navigate(`/quiz/${pillarId}`);
    } else {
      setIndex((i) => i + 1);
    }
  };

  return (
    <div className="max-w-2xl mx-auto pb-10">
      <XPToast trigger={toast} amount={30} />

      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate('/academy')} className="text-muted hover:text-ink text-sm">
          ← Map
        </button>
        <div className="flex-1 flex gap-1">
          {slides.map((_, i) => (
            <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= index ? 'bg-green' : 'bg-surface2'}`} />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
          className="card p-6 md:p-8"
        >
          <p className="label-mono text-green mb-2">
            {pillar.icon} {pillar.name} · {slide.kicker}
          </p>
          <h1 className="text-2xl font-bold mb-5">{slide.title}</h1>

          <div className="space-y-3 text-ink/90 leading-relaxed">
            {slide.body.map((line, i) => (
              <p key={i}>{renderBody(line)}</p>
            ))}
          </div>

          {slide.calculator === 'bps' && <BpsCalculator />}

          {slide.highlight && (
            <div className="card2 p-4 mt-5 border-l-4 border-l-green">
              <p className="label-mono mb-1">{slide.highlight.label}</p>
              <p className="font-medium">{slide.highlight.value}</p>
            </div>
          )}

          <button onClick={handleContinue} className="btn-primary w-full mt-8">
            {isLast ? 'Finish Lesson → Take Quiz' : 'Continue'} <span className="label-mono ml-1">+30 XP</span>
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
