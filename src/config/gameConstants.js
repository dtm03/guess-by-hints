export const ROUND_BATCH_SIZE = 8;
export const HINTS_PER_ROUND = 5;
export const MAX_WRONG_GUESSES = 3;

const BASE_POINTS = 30;
const HINT_PENALTY = 5;
const WRONG_GUESS_PENALTY = 5;

export function pointsForCorrectRound(hintIndex, remainingGuesses) {
  const hintsUsed = hintIndex + 1;
  const wrongGuesses = MAX_WRONG_GUESSES - remainingGuesses;
  const points =
    BASE_POINTS - hintsUsed * HINT_PENALTY - wrongGuesses * WRONG_GUESS_PENALTY;
  return Math.max(0, points);
}
