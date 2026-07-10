export const BADGES = [
  { id: 'door-opener', icon: '🚪', name: 'Door Opener', description: 'Complete your first roleplay' },
  { id: 'math-master', icon: '🧮', name: 'Math Master', description: 'Perfect score on a statement drill' },
  { id: 'on-fire', icon: '🔥', name: 'On Fire', description: 'Reach a 5 day streak' },
  { id: 'elite-closer', icon: '💎', name: 'Elite Closer', description: 'Score 90+ on a Brutal roleplay' },
  { id: 'scholar', icon: '📚', name: 'Scholar', description: 'Complete all 6 lesson pillars' },
  { id: 'top-producer', icon: '🏆', name: 'Top Producer', description: 'Reach 5,000 XP' },
  { id: 'speed-demon', icon: '⚡', name: 'Speed Demon', description: 'Complete a timed drill in under 45 seconds' },
  { id: 'trust-builder', icon: '🤝', name: 'Trust Builder', description: 'Use an empathy response in 3 roleplays' },
  { id: 'residual-king', icon: '💰', name: 'Residual King', description: 'Complete Pillar 6 with a perfect quiz score' },
  { id: 'sharpshooter', icon: '🎯', name: 'Sharpshooter', description: '10 quiz questions correct in a row' },
];

export function getBadge(id) {
  return BADGES.find((b) => b.id === id);
}
