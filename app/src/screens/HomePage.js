import React from "react";
import { Link } from "react-router-dom";
import GradientBackground from "../components/GradientBackground";
import { GAME_MODES } from "../config/gameModes";
import { HINTS_PER_ROUND, MAX_WRONG_GUESSES } from "../config/gameConstants";
import {
  HomeContainer,
  HomeLogo,
  HomeTitle,
  HowTo,
  HowToList,
  ModeGrid,
  ModeCard,
  ModeCardIcon,
} from "../styles/GlobalStyles";

export default function HomePage() {
  return (
    <HomeContainer>
      <GradientBackground color1="#134074" color2="#7899D4" />
      <HomeLogo
        src={require("../assets/sherlock.png")}
        alt="Guess by hints"
      />
      <HomeTitle>Guess by hints</HomeTitle>
      <HowTo>
        <HowToList>
          <li>
            Pick movies or books. Each round hides one title and starts with a
            single hard hint.
          </li>
          <li>
            Reveal another hint when you need it, up to {HINTS_PER_ROUND}. Each
            one gives more away than the last.
          </li>
          <li>
            You get {MAX_WRONG_GUESSES} wrong guesses. Fewer hints and fewer
            misses score more points. After {MAX_WRONG_GUESSES} misses, the
            title is shown and your score starts over.
          </li>
        </HowToList>
      </HowTo>
      <ModeGrid>
        <ModeCard as={Link} to={GAME_MODES.movie.path} aria-label="Movie game">
          <ModeCardIcon aria-hidden>🎬</ModeCardIcon>
        </ModeCard>
        <ModeCard as={Link} to={GAME_MODES.book.path} aria-label="Book game">
          <ModeCardIcon aria-hidden>📖</ModeCardIcon>
        </ModeCard>
      </ModeGrid>
    </HomeContainer>
  );
}