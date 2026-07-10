export const MISSION_POOL = [
  { id: 'quiz-clean', label: 'Answer 5 quiz questions without missing', xp: 200, type: 'quiz-clean', target: 5 },
  { id: 'roleplay-hard', label: 'Complete a roleplay on Hard or Brutal', xp: 300, type: 'roleplay-hard', target: 1 },
  { id: 'statement-drill', label: 'Finish a full statement drill', xp: 150, type: 'statement-drill', target: 1 },
  { id: 'lesson-pillar', label: 'Finish a lesson pillar', xp: 150, type: 'lesson-pillar', target: 1 },
  { id: 'roleplay-any', label: 'Complete any roleplay scenario', xp: 150, type: 'roleplay-any', target: 1 },
  { id: 'quiz-perfect', label: 'Get a perfect score on any quiz', xp: 250, type: 'quiz-perfect', target: 1 },
];

function seededShuffle(arr, seed) {
  const a = [...arr];
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function getDailyMissions(dateStr) {
  const seed = dateStr.split('-').reduce((sum, part) => sum + parseInt(part, 10), 0);
  return seededShuffle(MISSION_POOL, seed).slice(0, 3);
}
