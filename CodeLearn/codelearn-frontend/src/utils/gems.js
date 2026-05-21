import { HINT_GEM_COST } from '../config/constants';

export function canAffordHint(gems) {
  return gems >= HINT_GEM_COST;
}

export function getHintCost() {
  return HINT_GEM_COST;
}

export function calculateQuizGems(score, totalQuestions) {
  const percentage = score / totalQuestions;
  if (percentage === 1) return 50;
  if (percentage >= 0.8) return 30;
  if (percentage >= 0.6) return 15;
  return 5;
}
