import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PILLARS } from '../data/lessons';
import { XP_VALUES } from '../utils/xp';
import { getDailyMissions } from '../data/missions';

const AGENTS_KEY = 'jadapay_agents';
const ACTIVE_KEY = 'jadapay_active_agent_id';
const MAX_HEARTS = 3;

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(a, b) {
  const d1 = new Date(a + 'T00:00:00');
  const d2 = new Date(b + 'T00:00:00');
  return Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
}

function emptyPillarProgress() {
  const progress = {};
  PILLARS.forEach((p, idx) => {
    progress[p.id] = {
      slidesCompleted: [],
      quizStars: 0,
      quizBestScore: 0,
      unlocked: idx === 0,
    };
  });
  return progress;
}

function createAgentRecord(onboarding) {
  const today = todayStr();
  return {
    id: crypto.randomUUID(),
    name: onboarding.name,
    tenure: onboarding.tenure,
    challenges: onboarding.challenges || [],
    products: onboarding.products || [],
    createdAt: today,
    xp: 0,
    hearts: MAX_HEARTS,
    heartsRefillDate: today,
    streak: 1,
    lastActiveDate: today,
    badges: [],
    pillarProgress: emptyPillarProgress(),
    roleplayHistory: [],
    statementDrillHistory: [],
    speedDrillBestTime: null,
    dailyMissions: { date: today, missions: getDailyMissions(today).map((m) => ({ ...m, progress: 0, completed: false })) },
    notes: [],
    empathyResponseCount: 0,
    xpLog: [],
  };
}

function loadAgents() {
  try {
    const raw = localStorage.getItem(AGENTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveAgents(agents) {
  localStorage.setItem(AGENTS_KEY, JSON.stringify(agents));
}

const AgentContext = createContext(null);

export function AgentProvider({ children }) {
  const [agents, setAgents] = useState(loadAgents);
  const [activeId, setActiveId] = useState(() => localStorage.getItem(ACTIVE_KEY) || null);

  useEffect(() => {
    saveAgents(agents);
  }, [agents]);

  useEffect(() => {
    if (activeId) localStorage.setItem(ACTIVE_KEY, activeId);
  }, [activeId]);

  const agent = useMemo(() => agents.find((a) => a.id === activeId) || null, [agents, activeId]);

  const updateAgent = useCallback(
    (id, updater) => {
      setAgents((prev) => prev.map((a) => (a.id === id ? updater(a) : a)));
    },
    []
  );

  // Refill hearts + streak bookkeeping on load / day change
  useEffect(() => {
    if (!agent) return;
    const today = todayStr();
    if (agent.heartsRefillDate !== today || agent.lastActiveDate !== today) {
      updateAgent(agent.id, (a) => {
        const gap = daysBetween(a.lastActiveDate, today);
        const nextStreak = gap === 1 ? a.streak + 1 : gap === 0 ? a.streak : 1;
        const nextMissions =
          a.dailyMissions.date === today
            ? a.dailyMissions
            : { date: today, missions: getDailyMissions(today).map((m) => ({ ...m, progress: 0, completed: false })) };
        return {
          ...a,
          hearts: MAX_HEARTS,
          heartsRefillDate: today,
          lastActiveDate: today,
          streak: nextStreak,
          dailyMissions: nextMissions,
        };
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [agent?.id]);

  const createAgent = useCallback((onboarding) => {
    const record = createAgentRecord(onboarding);
    setAgents((prev) => [...prev, record]);
    setActiveId(record.id);
    return record;
  }, []);

  const switchAgent = useCallback((id) => setActiveId(id), []);

  const addXP = useCallback(
    (amount, reason = '') => {
      if (!agent) return;
      updateAgent(agent.id, (a) => ({
        ...a,
        xp: a.xp + amount,
        xpLog: [...a.xpLog.slice(-49), { amount, reason, date: new Date().toISOString() }],
      }));
    },
    [agent, updateAgent]
  );

  const addBadge = useCallback(
    (badgeId) => {
      if (!agent || agent.badges.includes(badgeId)) return;
      updateAgent(agent.id, (a) => ({ ...a, badges: [...a.badges, badgeId] }));
    },
    [agent, updateAgent]
  );

  const loseHeart = useCallback(() => {
    if (!agent) return;
    updateAgent(agent.id, (a) => ({ ...a, hearts: Math.max(0, a.hearts - 1) }));
  }, [agent, updateAgent]);

  const completeSlide = useCallback(
    (pillarId, slideIndex) => {
      if (!agent) return;
      const pillar = agent.pillarProgress[pillarId];
      if (pillar.slidesCompleted.includes(slideIndex)) return;
      updateAgent(agent.id, (a) => ({
        ...a,
        pillarProgress: {
          ...a.pillarProgress,
          [pillarId]: {
            ...a.pillarProgress[pillarId],
            slidesCompleted: [...a.pillarProgress[pillarId].slidesCompleted, slideIndex],
          },
        },
      }));
      addXP(XP_VALUES.LESSON_SLIDE, `Lesson slide: ${pillarId}`);
    },
    [agent, updateAgent, addXP]
  );

  const setQuizResult = useCallback(
    (pillarId, scorePct, stars) => {
      if (!agent) return;
      const order = PILLARS.find((p) => p.id === pillarId)?.order;
      updateAgent(agent.id, (a) => {
        const nextProgress = {
          ...a.pillarProgress,
          [pillarId]: {
            ...a.pillarProgress[pillarId],
            quizStars: Math.max(a.pillarProgress[pillarId].quizStars, stars),
            quizBestScore: Math.max(a.pillarProgress[pillarId].quizBestScore, scorePct),
          },
        };
        const nextPillar = PILLARS.find((p) => p.order === order + 1);
        if (nextPillar && stars >= 1) {
          nextProgress[nextPillar.id] = { ...nextProgress[nextPillar.id], unlocked: true };
        }
        return { ...a, pillarProgress: nextProgress };
      });
      if (scorePct === 100) addXP(XP_VALUES.QUIZ_PERFECT, `Perfect quiz: ${pillarId}`);
      if (pillarId === 'residuals' && scorePct === 100) addBadge('residual-king');
      if (PILLARS.every((p) => (agent.pillarProgress[p.id]?.quizStars || 0) >= 1)) addBadge('scholar');
    },
    [agent, updateAgent, addXP, addBadge]
  );

  const recordRoleplay = useCallback(
    (scenario, coaching) => {
      if (!agent) return;
      updateAgent(agent.id, (a) => ({
        ...a,
        roleplayHistory: [
          ...a.roleplayHistory,
          { scenarioId: scenario.id, scenarioName: scenario.name, difficulty: scenario.difficulty, date: new Date().toISOString(), overallScore: coaching.overallScore, rank: coaching.rank },
        ],
      }));
      addXP(XP_VALUES.ROLEPLAY_COMPLETE, `Roleplay: ${scenario.name}`);
      addBadge('door-opener');
      if (scenario.difficulty === 'Brutal' && coaching.overallScore >= 90) addBadge('elite-closer');
    },
    [agent, updateAgent, addXP, addBadge]
  );

  const recordStatementDrill = useCallback(
    (result) => {
      if (!agent) return;
      updateAgent(agent.id, (a) => ({
        ...a,
        statementDrillHistory: [...a.statementDrillHistory, { ...result, date: new Date().toISOString() }],
        speedDrillBestTime:
          result.timeSeconds != null && (a.speedDrillBestTime == null || result.timeSeconds < a.speedDrillBestTime)
            ? result.timeSeconds
            : a.speedDrillBestTime,
      }));
      addXP(XP_VALUES.STATEMENT_DRILL, 'Statement drill');
      if (result.accuracy === 100) addBadge('math-master');
      if (result.timeSeconds != null && result.timeSeconds < 45) addBadge('speed-demon');
    },
    [agent, updateAgent, addXP, addBadge]
  );

  const bumpMissionProgress = useCallback(
    (type, amount = 1) => {
      if (!agent) return;
      updateAgent(agent.id, (a) => {
        const missions = a.dailyMissions.missions.map((m) => {
          if (m.type !== type || m.completed) return m;
          const progress = Math.min(m.target, m.progress + amount);
          const completed = progress >= m.target;
          return { ...m, progress, completed };
        });
        return { ...a, dailyMissions: { ...a.dailyMissions, missions } };
      });
      const mission = agent.dailyMissions.missions.find((m) => m.type === type && !m.completed);
      if (mission && mission.progress + amount >= mission.target) {
        addXP(mission.xp, `Daily mission: ${mission.label}`);
      }
    },
    [agent, updateAgent, addXP]
  );

  const addNote = useCallback(
    (text, tag) => {
      if (!agent) return;
      updateAgent(agent.id, (a) => ({
        ...a,
        notes: [{ id: crypto.randomUUID(), text, tag, date: new Date().toISOString() }, ...a.notes],
      }));
    },
    [agent, updateAgent]
  );

  const deleteNote = useCallback(
    (noteId) => {
      if (!agent) return;
      updateAgent(agent.id, (a) => ({ ...a, notes: a.notes.filter((n) => n.id !== noteId) }));
    },
    [agent, updateAgent]
  );

  useEffect(() => {
    if (agent && agent.streak >= 5) addBadge('on-fire');
    if (agent && agent.xp >= 5000) addBadge('top-producer');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [agent?.streak, agent?.xp]);

  const value = {
    agent,
    agents,
    createAgent,
    switchAgent,
    addXP,
    addBadge,
    loseHeart,
    completeSlide,
    setQuizResult,
    recordRoleplay,
    recordStatementDrill,
    bumpMissionProgress,
    addNote,
    deleteNote,
  };

  return <AgentContext.Provider value={value}>{children}</AgentContext.Provider>;
}

export function useAgent() {
  const ctx = useContext(AgentContext);
  if (!ctx) throw new Error('useAgent must be used within AgentProvider');
  return ctx;
}
