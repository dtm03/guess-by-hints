import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import GradientBackground from "../components/GradientBackground";
import GuessInput from "../components/GuessInput";
import {
  handleNewHint,
  takeGuess,
  resetGame,
  skipRound,
} from "../utils/gameUtils";
import { useGameState } from "../hooks/useGameState";
import { getModeConfig } from "../config/gameModes";
import { ROUND_BATCH_SIZE, isDemoMode } from "../api";
import { HINTS_PER_ROUND, MAX_WRONG_GUESSES } from "../config/gameConstants";
import {
  Container,
  GameMain,
  RemainingGuesses,
  HintsMeta,
  GameStatus,
  GamePlayColumn,
  AnswerReveal,
  Hint,
  HintList,
  Button,
  LoadingContainer,
  LoadingMessage,
  LoadingSubtext,
  StatsBar,
  StatItem,
  StatLabel,
  StatValue,
  StatValueScore,
  ButtonGroup,
  BackLink,
  DemoBanner,
} from "../styles/GlobalStyles";

export default function GameScreen({ mode = "movie" }) {
  const demo = isDemoMode();
  const config = getModeConfig(mode);
  const gameState = useGameState();

  useEffect(() => {
    resetGame(true, gameState, mode);
  }, [mode]);

  const roundData = gameState.roundData;
  const answer = roundData?.[config.answerKey];
  const maxHints = roundData?.hints?.length ?? HINTS_PER_ROUND;
  const hintsRevealed = gameState.hintIndex + 1;
  const allHintsShown = gameState.hintIndex >= maxHints - 1;
  const isLastGuess =
    gameState.remainingNumberOfGuesses === 0 &&
    gameState.isGuessCorrect === false;
  const showAnswer = isLastGuess;
  const canPlay = !showAnswer;

  if (!roundData) {
    const status =
      gameState.loadingStatus ?? "Loading your next round…";

    return (
      <LoadingContainer>
        <GradientBackground color1="#134074" color2="#7899D4" />
        <LoadingMessage key={status}>{status}</LoadingMessage>
        <LoadingSubtext>
          We load {ROUND_BATCH_SIZE} rounds per AI request. You play through
          those first; the next batch starts only when the queue is empty.
          {!demo && (
            <>
              {" "}
              Designing without API? Open{" "}
              <code>?demo=1</code> (e.g. /movie?demo=1).
            </>
          )}
        </LoadingSubtext>
      </LoadingContainer>
    );
  }

  return (
    <Container>
      <GradientBackground
        color1={
          gameState.isGuessCorrect === null
            ? "#134074"
            : gameState.isGuessCorrect
            ? "#C3D350"
            : "#C52233"
        }
        color2={
          gameState.isGuessCorrect === null
            ? "#7899D4"
            : gameState.isGuessCorrect
            ? "#52AA5E"
            : "#FF8833"
        }
      />

      {demo && (
        <DemoBanner>
          Demo mode — sample data, no API. Score still stacks across rounds.
        </DemoBanner>
      )}

      <StatsBar>
        <StatItem>
          <StatLabel>{config.statLabel}</StatLabel>
          <StatValue>{gameState.itemsGuessed}</StatValue>
        </StatItem>
        <StatItem>
          <StatLabel>Points</StatLabel>
          <StatValueScore>{gameState.score}</StatValueScore>
        </StatItem>
        <StatItem>
          <StatLabel>Rounds Played</StatLabel>
          <StatValue>{gameState.roundsPlayed}</StatValue>
        </StatItem>
      </StatsBar>

      <GameMain>
        {showAnswer ? (
          <AnswerReveal>You should have guessed: {answer}</AnswerReveal>
        ) : (
          <GameStatus>
            <RemainingGuesses>
              Wrong guesses left: {gameState.remainingNumberOfGuesses} /{" "}
              {MAX_WRONG_GUESSES}
            </RemainingGuesses>
            <HintsMeta>
              Hints revealed: {hintsRevealed} / {maxHints}
            </HintsMeta>
          </GameStatus>
        )}

        {canPlay && (
          <GamePlayColumn>
            <GuessInput
              guess={gameState.guess}
              setGuess={gameState.setGuess}
              takeGuess={() => takeGuess(gameState, mode)}
            />

            <HintList>
              {roundData.hints
                ?.slice(0, hintsRevealed)
                .filter((hint) => hint?.trim())
                .map((hint, index) => (
                  <Hint key={index}>
                    Hint {index + 1}: {hint}
                  </Hint>
                ))}
            </HintList>

            <ButtonGroup>
              {!allHintsShown && (
                <Button
                  onClick={() =>
                    handleNewHint(
                      gameState.hintIndex,
                      gameState.setHintIndex,
                      roundData.hints
                    )
                  }
                >
                  New Hint
                </Button>
              )}
              <Button onClick={() => skipRound(gameState, mode)}>
                {config.skipLabel}
              </Button>
            </ButtonGroup>
          </GamePlayColumn>
        )}

        {showAnswer && (
          <HintList>
            {roundData.hints
              ?.filter((hint) => hint?.trim())
              .map((hint, index) => (
                <Hint key={index}>
                  Hint {index + 1}: {hint}
                </Hint>
              ))}
          </HintList>
        )}
      </GameMain>

      <BackLink as={Link} to="/">
        ← Choose movie or book
      </BackLink>
    </Container>
  );
}