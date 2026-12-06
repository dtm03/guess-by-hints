import React from "react";
import { Link } from "react-router-dom";
import GradientBackground from "../components/GradientBackground";
import { GAME_MODES } from "../config/gameModes";
import {
  HomeContainer,
  HomeLogo,
  HomeTitle,
  HomeSubtitle,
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
      <HomeSubtitle>
        Don't worry, the hints will get more helpful the more often you guess
        incorrectly
      </HomeSubtitle>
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