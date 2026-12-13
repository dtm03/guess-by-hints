import { useEffect, useRef, useState } from "react";
import { getRound } from "../api";
import {
  MAX_WRONG_GUESSES,
  pointsForCorrectRound,
} from "../config/gameConstants";
import { titlesMatch } from "../utils/stringUtils";

const increment = (count) => count + 1;

export function useGame(mode) {
  const [score, setScore] = useState(0);
  const [remainingGuesses, setRemainingGuesses] = useState(MAX_WRONG_GUESSES);
  const [isGuessCorrect, setIsGuessCorrect] = useState(null);
  const [guess, setGuess] = useState("");
  const [hintIndex, setHintIndex] = useState(0);
  const [roundData, setRoundData] = useState(null);
  const [roundsPlayed, setRoundsPlayed] = useState(0);
  const [itemsGuessed, setItemsGuessed] = useState(0);
  const [loadingStatus, setLoadingStatus] = useState("Getting ready…");
  const [roundNumber, setRoundNumber] = useState(1);
  const roundSignal = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    roundSignal.current = signal;

    const showStatus = (status) => {
      if (!signal.aborted) setLoadingStatus(status);
    };
    getRound(mode, showStatus, signal).then((round) => {
      if (!signal.aborted) setRoundData(round);
    });

    return () => controller.abort();
  }, [mode, roundNumber]);

  const startNextRound = () => {
    setHintIndex(0);
    setIsGuessCorrect(null);
    setGuess("");
    setRemainingGuesses(MAX_WRONG_GUESSES);
    setRoundData(null);
    setLoadingStatus("Getting ready…");
    setRoundNumber(increment);
  };

  const duringThisRound = (callback, delay) => {
    const signal = roundSignal.current;
    setTimeout(() => {
      if (!signal.aborted) callback();
    }, delay);
  };

  const handleCorrectGuess = () => {
    const points = pointsForCorrectRound(hintIndex, remainingGuesses);
    setIsGuessCorrect(true);
    setScore(score + points);
    setItemsGuessed(increment);
    setRoundsPlayed(increment);
    duringThisRound(startNextRound, 1000);
  };

  const handleWrongGuess = () => {
    const remaining = remainingGuesses - 1;
    setIsGuessCorrect(false);
    setRemainingGuesses(remaining);

    if (remaining > 0) {
      duringThisRound(() => setIsGuessCorrect(null), 300);
      return;
    }
    duringThisRound(() => setRoundsPlayed(increment), 300);
    duringThisRound(() => {
      setScore(0);
      startNextRound();
    }, 3300);
  };

  const takeGuess = () => {
    const isShowingResult = isGuessCorrect !== null;
    if (isShowingResult || !guess.trim()) return;

    if (titlesMatch(guess, roundData.title)) {
      handleCorrectGuess();
    } else {
      handleWrongGuess();
    }
  };

  const skipRound = () => {
    if (isGuessCorrect) return;
    setRoundsPlayed(increment);
    startNextRound();
  };

  const revealHint = () => setHintIndex(increment);

  return {
    score,
    remainingGuesses,
    isGuessCorrect,
    guess,
    setGuess,
    hintIndex,
    roundData,
    roundsPlayed,
    itemsGuessed,
    loadingStatus,
    takeGuess,
    skipRound,
    revealHint,
  };
}
