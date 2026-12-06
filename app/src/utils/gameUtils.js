import { getRoundAndHints } from "../api";
import { getModeConfig } from "../config/gameModes";
import {
  MAX_WRONG_GUESSES,
  pointsForCorrectRound,
} from "../config/gameConstants";
import { titlesMatch } from "./stringUtils";

export const handleNewHint = (hintIndex, setHintIndex, hints) => {
  if (hintIndex < hints.length - 1) {
    setHintIndex(hintIndex + 1);
  }
};

function getAnswer(roundData, mode) {
  const { answerKey } = getModeConfig(mode);
  return roundData?.[answerKey];
}

export const takeGuess = (gameState, mode) => {
  const answer = getAnswer(gameState.roundData, mode);
  if (titlesMatch(gameState.guess, answer)) {
    gameState.setIsGuessCorrect(true);
    const points = pointsForCorrectRound(
      gameState.hintIndex,
      gameState.remainingNumberOfGuesses
    );
    gameState.setScore(gameState.score + points);
    gameState.setItemsGuessed(gameState.itemsGuessed + 1);
    gameState.setRoundsPlayed(gameState.roundsPlayed + 1);

    setTimeout(() => {
      resetGame(false, gameState, mode);
    }, 1000);
    return true;
  }

  gameState.setIsGuessCorrect(false);
  const nextRemaining = gameState.remainingNumberOfGuesses - 1;
  gameState.setRemainingNumberOfGuesses(Math.max(0, nextRemaining));

  setTimeout(() => {
    if (nextRemaining <= 0) {
      gameState.setRoundsPlayed(gameState.roundsPlayed + 1);
      setTimeout(() => {
        gameState.setIsGuessCorrect(null);
        gameState.setScore(0);
        resetGame(false, gameState, mode);
      }, 3000);
    } else {
      gameState.setIsGuessCorrect(null);
    }
  }, 300);
  return false;
};

export const skipRound = (gameState, mode) => {
  gameState.setRoundsPlayed(gameState.roundsPlayed + 1);
  resetGame(false, gameState, mode);
};

export const resetGame = async (resetScore, gameState, mode) => {
  if (resetScore) {
    gameState.setScore(0);
  }
  gameState.setHintIndex(0);
  gameState.setIsGuessCorrect(null);
  gameState.setGuess("");
  gameState.setRemainingNumberOfGuesses(MAX_WRONG_GUESSES);

  gameState.setRoundData(null);
  gameState.setLoadingStatus("Getting ready…");

  let data = await getRoundAndHints(mode, gameState.setLoadingStatus);
  if (!data) {
    gameState.setLoadingStatus("Retrying…");
    data = await getRoundAndHints(mode, gameState.setLoadingStatus);
  }
  if (data) {
    gameState.setRoundData(data);
    gameState.setLoadingStatus(null);
  } else {
    gameState.setLoadingStatus(
      "Could not load a round. Add ?demo=1 to the URL for offline sample data, or check app/.env."
    );
  }
};