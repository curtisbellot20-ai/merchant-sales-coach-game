import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAgent } from '../hooks/useAgent';
import { PILLARS } from '../data/lessons';

const COLOR_CLASSES = {
  green: { border: 'border-green', text: 'text-green', shadow: 'hover:shadow-glow', bg: 'bg-green/10' },
  blue: { border: 'border-blue', text: 'text-blue', shadow: 'hover:shadow-glowBlue', bg: 'bg-blue/10' },
  purple: { border: 'border-purple', text: 'text-purple', shadow: 'hover:shadow-glowPurple', bg: 'bg-purple/10' },
  amber: { border: 'border-amber', text: 'text-amber', shadow: 'hover:shadow-glowAmber', bg: 'bg-amber/10' },
  red: { border: 'border-red', text: 'text-red', shadow: 'hover:shadow-glowRed', bg: 'bg-red/10' },
};

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < count ? 'opacity-100' : 'opacity-20'}>
          ⭐
        </span>
      ))}
    </div>
  );
}

function PillarNode({ pillar, progress, onClick }) {
  const colors = COLOR_CLASSES[pillar.color];
  const unlocked = progress.unlocked;
  const slideCount = progress.slidesCompleted?.length || 0;

  return (
    <motion.button
      whileHover={unlocked ? { scale: 1.03 } : {}}
      whileTap={unlocked ? { scale: 0.97 } : {}}
      onClick={onClick}
      disabled={!unlocked}
      className={`card p-5 text-left w-full transition-all ${unlocked ? `${colors.shadow} cursor-pointer` : 'opacity-50 cursor-not-allowed'} ${
        unlocked ? colors.border : 'border-border'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className={`text-3xl w-12 h-12 rounded-xl flex items-center justify-center ${colors.bg}`}>
          {unlocked ? pillar.icon : '🔒'}
        </span>
        <Stars count={progress.quizStars} />
      </div>
      <h3 className="font-bold mb-1">
        Pillar {pillar.order} · {pillar.name}
      </h3>
      <p className="text-muted text-sm mb-3">{pillar.description}</p>
      <div className="flex items-center justify-between label-mono">
        <span>{slideCount} slides done</span>
        <span className={colors.text}>+30 XP / slide</span>
      </div>
    </motion.button>
  );
}

const LAYOUT_ORDER = [1, 2, 3, 6, 5, 4];

export default function AcademyMap() {
  const { agent } = useAgent();
  const navigate = useNavigate();
  if (!agent) return null;

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-2xl font-bold mb-1">Academy Map</h1>
        <p className="text-muted text-sm">Work through all 6 pillars. Complete the quiz to unlock the next one.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {LAYOUT_ORDER.map((order) => {
          const pillar = PILLARS.find((p) => p.order === order);
          const progress = agent.pillarProgress[pillar.id];
          return (
            <PillarNode
              key={pillar.id}
              pillar={pillar}
              progress={progress}
              onClick={() => navigate(`/lesson/${pillar.id}`)}
            />
          );
        })}
      </div>
    </div>
  );
}
