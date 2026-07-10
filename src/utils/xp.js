export const RANKS = [
  { title: 'Recruit', min: 0, max: 500 },
  { title: 'Agent', min: 500, max: 1500 },
  { title: 'Senior Agent', min: 1500, max: 3000 },
  { title: 'Closer', min: 3000, max: 5000 },
  { title: 'Top Producer', min: 5000, max: 8000 },
  { title: 'Legend', min: 8000, max: Infinity },
];

export const XP_VALUES = {
  LESSON_SLIDE: 30,
  QUIZ_CORRECT: 50,
  QUIZ_STREAK_BONUS: 25,
  ROLEPLAY_COMPLETE: 100,
  STATEMENT_DRILL: 150,
  QUIZ_PERFECT: 200,
};

export function getRank(xp) {
  return RANKS.find((r) => xp >= r.min && xp < r.max) || RANKS[RANKS.length - 1];
}

export function getRankIndex(xp) {
  return RANKS.findIndex((r) => xp >= r.min && xp < r.max);
}

export function getRankProgress(xp) {
  const rank = getRank(xp);
  if (rank.max === Infinity) return 1;
  return (xp - rank.min) / (rank.max - rank.min);
}

export function getNextRank(xp) {
  const idx = getRankIndex(xp);
  return RANKS[idx + 1] || null;
}
