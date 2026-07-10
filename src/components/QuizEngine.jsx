import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAgent } from '../hooks/useAgent';
import { PILLARS } from '../data/lessons';
import { getQuizForPillar } from '../data/quizzes';
import { XP_VALUES } from '../utils/xp';
import XPToast from './XPToast';

function starsForScore(pct) {
  if (pct >= 90) return 3;
  if (pct >= 70) return 2;
  if (pct >= 50) return 1;
  return 0;
}

export default function QuizEngine() {
  const { pillarId } = useParams();
  const navigate = useNavigate();
  const { agent, loseHeart, setQuizResult, addXP, bumpMissionProgress } = useAgent();

  const pillar = PILLARS.find((p) => p.id === pillarId);
  const questions = getQuizForPillar(pillarId);

  const [practiceMode, setPracticeMode] = useState(false);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [streak, setStreak] = useState(0);
  const [toastAmount, setToastAmount] = useState(0);
  const [toastTrigger, setToastTrigger] = useState(0);
  const [done, setDone] = useState(false);

  if (!agent || !pillar) return null;

  if (agent.hearts <= 0 && !practiceMode && !done) {
    return (
      <div className="max-w-md mx-auto card p-8 text-center mt-16">
        <p className="text-4xl mb-3">💔</p>
        <h2 className="text-xl font-bold mb-2">Out of hearts</h2>
        <p className="text-muted mb-6 text-sm">
          You'll refill to 3 hearts tomorrow. Or keep sharpening your skills in practice mode — no heart risk, but no
          XP either.
        </p>
        <div className="flex gap-3 justify-center">
          <button className="btn-secondary" onClick={() => navigate('/academy')}>
            Back to Map
          </button>
          <button className="btn-primary" onClick={() => setPracticeMode(true)}>
            Practice Mode
          </button>
        </div>
      </div>
    );
  }

  const question = questions[index];
  const correct = selected === question?.correctIndex;

  const handleSelect = (optIdx) => {
    if (selected !== null) return;
    setSelected(optIdx);
    const isCorrect = optIdx === question.correctIndex;
    setAnswers((prev) => [...prev, isCorrect]);

    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (!practiceMode) {
        let xp = XP_VALUES.QUIZ_CORRECT;
        if (newStreak >= 3 && newStreak % 3 === 0) xp += XP_VALUES.QUIZ_STREAK_BONUS;
        addXP(xp, `Quiz correct: ${pillarId}`);
        setToastAmount(xp);
        setToastTrigger((t) => t + 1);
      }
    } else {
      setStreak(0);
      if (!practiceMode) loseHeart();
    }
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      finishQuiz();
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  const finishQuiz = () => {
    const correctCount = answers.filter(Boolean).length;
    const pct = Math.round((correctCount / questions.length) * 100);
    const stars = starsForScore(pct);
    if (!practiceMode) {
      setQuizResult(pillarId, pct, stars);
      if (pct === 100) bumpMissionProgress('quiz-perfect', 1);
      bumpMissionProgress('quiz-clean', correctCount === questions.length ? questions.length : 0);
    }
    setDone(true);
  };

  if (done) {
    const correctCount = answers.filter(Boolean).length;
    const pct = Math.round((correctCount / questions.length) * 100);
    const stars = starsForScore(pct);
    return (
      <div className="max-w-lg mx-auto card p-8 text-center mt-10">
        <p className="text-5xl mb-3">{stars === 3 ? '🏆' : stars >= 1 ? '🎉' : '📚'}</p>
        <h2 className="text-2xl font-bold mb-1">
          {correctCount}/{questions.length} Correct
        </h2>
        <p className="text-muted mb-4">{pct}% score {practiceMode && '(practice mode — no XP)'}</p>
        <div className="flex justify-center gap-1 mb-6 text-2xl">
          {[0, 1, 2].map((i) => (
            <span key={i} className={i < stars ? 'opacity-100' : 'opacity-20'}>
              ⭐
            </span>
          ))}
        </div>
        <div className="flex gap-3 justify-center">
          <button className="btn-secondary" onClick={() => navigate('/academy')}>
            Back to Map
          </button>
          <button
            className="btn-primary"
            onClick={() => {
              setIndex(0);
              setSelected(null);
              setAnswers([]);
              setStreak(0);
              setDone(false);
            }}
          >
            Retry Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto pb-10">
      <XPToast trigger={toastTrigger} amount={toastAmount} />

      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate('/academy')} className="text-muted hover:text-ink text-sm">
          ← Map
        </button>
        <div className="flex-1 flex gap-1">
          {questions.map((_, i) => (
            <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= index ? 'bg-blue' : 'bg-surface2'}`} />
          ))}
        </div>
        <span className="label-mono">
          {index + 1}/{questions.length}
        </span>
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
          <p className="label-mono text-blue mb-3">
            {pillar.icon} {pillar.name} Quiz
          </p>
          <h2 className="text-xl font-semibold mb-6">{question.question}</h2>

          <div className="space-y-3">
            {question.options.map((opt, i) => {
              let style = 'bg-surface2 border-border hover:border-muted';
              if (selected !== null) {
                if (i === question.correctIndex) style = 'bg-green/15 border-green text-green';
                else if (i === selected) style = 'bg-red/15 border-red text-red';
                else style = 'bg-surface2 border-border opacity-50';
              }
              return (
                <button
                  key={i}
                  onClick={() => handleSelect(i)}
                  disabled={selected !== null}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition-all ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-5"
            >
              <div className={`card2 p-4 border-l-4 ${correct ? 'border-l-green' : 'border-l-red'}`}>
                <p className="font-semibold mb-1">{correct ? 'Correct!' : 'Not quite.'}</p>
                <p className="text-sm text-muted">{question.explanation}</p>
              </div>
              <button onClick={handleNext} className="btn-primary w-full mt-4">
                {index + 1 >= questions.length ? 'See Results' : 'Next Question'}
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
