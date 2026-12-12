import { Link } from "react-router-dom";
import GradientBackground from "../components/GradientBackground";
import GuessInput from "../components/GuessInput";
import { useGame } from "../hooks/useGame";
import { GAME_MODES } from "../config/gameModes";
import { isDemoMode } from "../api";
import { MAX_WRONG_GUESSES, ROUND_BATCH_SIZE } from "../config/gameConstants";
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

const NEUTRAL_GRADIENT = { color1: "#134074", color2: "#7899D4" };
const CORRECT_GRADIENT = { color1: "#C3D350", color2: "#52AA5E" };
const WRONG_GRADIENT = { color1: "#C52233", color2: "#FF8833" };

function gradientFor(isGuessCorrect) {
  if (isGuessCorrect === null) return NEUTRAL_GRADIENT;
  return isGuessCorrect ? CORRECT_GRADIENT : WRONG_GRADIENT;
}

function Hints({ hints }) {
  return (
    <HintList>
      {hints.map((hint, index) => (
        <Hint key={index}>
          Hint {index + 1}: {hint}
        </Hint>
      ))}
    </HintList>
  );
}

export default function GameScreen({ mode }) {
  const demo = isDemoMode();
  const { statLabel, skipLabel } = GAME_MODES[mode];
  const game = useGame(mode);
  const { roundData, hintIndex, isGuessCorrect, remainingGuesses } = game;

  if (!roundData) {
    return (
      <LoadingContainer>
        <GradientBackground {...NEUTRAL_GRADIENT} />
        <LoadingMessage key={game.loadingStatus}>
          {game.loadingStatus}
        </LoadingMessage>
        <LoadingSubtext>
          We load {ROUND_BATCH_SIZE} rounds per AI request. You play through
          those first; the next batch starts only when the queue is empty.
          {!demo && (
            <>
              {" "}
              Designing without API? Open <code>?demo=1</code> (e.g.
              /movie?demo=1).
            </>
          )}
        </LoadingSubtext>
      </LoadingContainer>
    );
  }

  const { title, hints } = roundData;
  const hintsRevealed = hintIndex + 1;
  const showAnswer = remainingGuesses === 0 && isGuessCorrect === false;

  return (
    <Container>
      <GradientBackground {...gradientFor(isGuessCorrect)} />

      {demo && (
        <DemoBanner>
          Demo mode — sample data, no API. Score still stacks across rounds.
        </DemoBanner>
      )}

      <StatsBar>
        <StatItem>
          <StatLabel>{statLabel}</StatLabel>
          <StatValue>{game.itemsGuessed}</StatValue>
        </StatItem>
        <StatItem>
          <StatLabel>Points</StatLabel>
          <StatValueScore>{game.score}</StatValueScore>
        </StatItem>
        <StatItem>
          <StatLabel>Rounds Played</StatLabel>
          <StatValue>{game.roundsPlayed}</StatValue>
        </StatItem>
      </StatsBar>

      <GameMain>
        {showAnswer ? (
          <>
            <AnswerReveal>You should have guessed: {title}</AnswerReveal>
            <Hints hints={hints} />
          </>
        ) : (
          <>
            <GameStatus>
              <RemainingGuesses>
                Wrong guesses left: {remainingGuesses} / {MAX_WRONG_GUESSES}
              </RemainingGuesses>
              <HintsMeta>
                Hints revealed: {hintsRevealed} / {hints.length}
              </HintsMeta>
            </GameStatus>
            <GamePlayColumn>
              <GuessInput
                guess={game.guess}
                setGuess={game.setGuess}
                takeGuess={game.takeGuess}
              />
              <Hints hints={hints.slice(0, hintsRevealed)} />
              <ButtonGroup>
                {hintsRevealed < hints.length && (
                  <Button onClick={game.revealHint}>New Hint</Button>
                )}
                <Button onClick={game.skipRound}>{skipLabel}</Button>
              </ButtonGroup>
            </GamePlayColumn>
          </>
        )}
      </GameMain>

      <BackLink as={Link} to="/">
        ← Choose movie or book
      </BackLink>
    </Container>
  );
}
