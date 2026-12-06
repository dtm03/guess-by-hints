/** Wrong title attempts allowed each round (separate from hint count). */
export const MAX_WRONG_GUESSES = 3;

/** Hints the AI provides per round; you reveal them with “New hint”. */
export const HINTS_PER_ROUND = 5;

const BASE_POINTS = 30;
const HINT_PENALTY = 5;
const WRONG_GUESS_PENALTY = 5;

/** Fewer points when you use more hints or more wrong guesses. */
export function pointsForCorrectRound(hintIndex, remainingGuesses) {
  const hintsUsed = hintIndex + 1;
  const wrongGuesses = MAX_WRONG_GUESSES - remainingGuesses;
  const raw =
    BASE_POINTS -
    hintsUsed * HINT_PENALTY -
    wrongGuesses * WRONG_GUESS_PENALTY;
  return Math.max(0, raw);
}