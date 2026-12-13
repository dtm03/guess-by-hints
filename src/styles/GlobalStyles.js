import styled, { css } from "styled-components";

const glassPanel = css`
  box-sizing: border-box;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 16px;
`;

export const Container = styled.div`
  height: 100vh;
  height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  overflow: hidden;
  color: #fff;
`;

export const GameMain = styled.main`
  position: relative;
  z-index: 1;
  flex: 1;
  width: 100%;
  max-width: 520px;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 0;
  overflow-y: auto;
  padding: 16px 16px 64px;
  box-sizing: border-box;

  @media (max-width: 480px) {
    padding: 12px 12px 56px;
  }
`;

export const GameStatus = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin: 8px 0 16px;
  flex-shrink: 0;
`;

export const GamePlayColumn = styled.div`
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;
  min-height: min(420px, 55vh);
  padding: 12px 0 16px;
  box-sizing: border-box;
`;

export const RemainingGuesses = styled.p`
  font-size: 14px;
  color: #d5d0cd;
  font-weight: 600;
  margin: 0;
  flex-shrink: 0;

  @media (max-width: 480px) {
    font-size: 13px;
  }
`;

export const HintsMeta = styled(RemainingGuesses)`
  font-weight: 400;
  opacity: 0.95;
`;

export const AnswerReveal = styled.p`
  margin: 12px 0 20px;
  font-size: 18px;
  font-weight: 700;
  text-align: center;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);

  @media (max-width: 480px) {
    font-size: 16px;
  }
`;

export const HintList = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: clamp(12px, 2.8vh, 20px);
  flex-shrink: 0;
`;

export const Hint = styled.p`
  font-size: clamp(14px, 2vh, 16px);
  margin: 0;
  text-align: center;
  line-height: 1.45;
  padding: 0 12px;

  @media (max-width: 480px) {
    line-height: 1.4;
  }
`;

export const GuessForm = styled.form`
  display: flex;
  align-items: center;
  border: 1px solid #d5d0cd;
  padding: 5px 5px 5px 24px;
  border-radius: 40px;
  background-color: #fff;
  box-sizing: border-box;
  width: 100%;
  max-width: 360px;
  flex-shrink: 0;

  @media (max-width: 480px) {
    padding: 5px 10px 5px 16px;
    max-width: 290px;
    min-height: 40px;
    align-items: stretch;
  }
`;

export const Button = styled.button`
  background-color: #7899d4;
  color: #fff;
  border: none;
  border-radius: 40px;
  padding: 15px 25px;
  font-size: 18px;
  font-family: inherit;
  font-weight: 800;
  cursor: pointer;
  margin: 0;
  flex-shrink: 0;
  align-self: center;

  &:hover {
    opacity: 0.9;
  }

  &:active {
    transform: scale(0.98);
  }

  @media (max-width: 480px) {
    padding: 10px 20px;
    font-size: 14px;
    min-width: 60px;
  }
`;

export const TextInput = styled.input`
  flex: 1;
  min-width: 0;
  font-size: 16px;
  color: #738296;
  font-family: inherit;
  border: none;
  outline: none;
  background: transparent;
  height: 36px;
  line-height: 36px;
  box-sizing: border-box;

  &::placeholder {
    color: #d5d0cd;
  }

  @media (max-width: 480px) {
    margin-top: 2px;
    font-size: 15px;
    line-height: 32px;
  }
`;

export const LoadingContainer = styled(Container)`
  justify-content: center;
`;

export const LoadingMessage = styled.p`
  margin: 0 24px;
  max-width: 28rem;
  font-size: clamp(1rem, 3.5vw, 1.2rem);
  font-weight: 600;
  line-height: 1.5;
  text-align: center;
  z-index: 1;
`;

export const LoadingSubtext = styled.p`
  margin: 16px 24px 0;
  max-width: 26rem;
  color: #d5d0cd;
  font-size: 0.9rem;
  line-height: 1.45;
  text-align: center;
  z-index: 1;
  opacity: 0.95;
`;

export const StatsBar = styled.div`
  align-self: stretch;
  margin: 12px 16px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 40px;
  padding: 8px 24px;
  font-weight: 600;
  font-size: 14px;

  @media (max-width: 480px) {
    padding: 6px 16px;
    font-size: 11px;
    border-radius: 28px;
    margin: 8px 10px 0;
  }
`;

export const StatItem = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  text-align: center;
  min-width: 0;

  @media (max-width: 480px) {
    gap: 1px;
    min-width: 60px;
  }
`;

export const StatLabel = styled.span`
  font-size: 12px;
  opacity: 0.8;
  white-space: nowrap;
`;

export const StatValue = styled.span`
  font-size: 16px;
  font-weight: 800;

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

export const StatValueScore = styled(StatValue)`
  font-size: 22px;
  color: #d5d0cd;

  @media (max-width: 480px) {
    font-size: 18px;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
  flex-shrink: 0;

  button {
    padding: 12px 20px;
    font-size: 16px;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    gap: 8px;
    max-width: 200px;
    margin-top: 10px;

    button {
      padding: 10px 18px;
      font-size: 14px;
    }
  }
`;

export const HomeContainer = styled(Container)`
  justify-content: safe center;
  overflow: auto;
  padding: 24px 24px 32px;
  box-sizing: border-box;
`;

export const HomeLogo = styled.img`
  width: clamp(80px, 20vw, 120px);
  height: clamp(80px, 20vw, 120px);
  border-radius: 50%;
  object-fit: cover;
  margin: 0 0 16px;
  z-index: 1;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
`;

export const HomeTitle = styled.h1`
  font-size: clamp(2rem, 6vw, 3.5rem);
  font-weight: 800;
  text-align: center;
  margin: 0 0 12px;
  z-index: 1;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
`;

export const HowTo = styled.section`
  ${glassPanel}
  width: min(100%, 28rem);
  margin: 0 0 28px;
  padding: 14px 18px;
  z-index: 1;

  @media (max-width: 480px) {
    margin-bottom: 16px;
    padding: 12px 14px;
  }
`;

export const HowToList = styled.ol`
  margin: 0;
  padding-left: 1.25rem;
  color: #f3f0ee;
  font-size: 0.95rem;
  line-height: 1.45;

  li + li {
    margin-top: 8px;
  }
`;

export const ModeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(120px, 180px));
  gap: 16px;
  z-index: 1;
  width: min(100%, 376px);

  @media (max-width: 480px) {
    gap: 12px;
  }
`;

export const ModeCard = styled.div`
  ${glassPanel}
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  aspect-ratio: 1;
  padding: 8px;
  color: #fff;
  transition:
    transform 0.2s ease,
    background 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    background: rgba(255, 255, 255, 0.2);
  }
`;

export const ModeCardIcon = styled.span`
  font-size: clamp(2.25rem, 7vw, 3rem);
  line-height: 1;
`;

export const DemoBanner = styled.div`
  align-self: stretch;
  margin: 8px 16px 0;
  padding: 8px 14px;
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.35);
  font-size: 12px;
  font-weight: 600;
  text-align: center;
  line-height: 1.35;

  @media (max-width: 480px) {
    margin: 6px 10px 0;
    font-size: 11px;
  }
`;

export const BackLink = styled.a`
  position: absolute;
  bottom: 24px;
  left: 24px;
  z-index: 11;
  color: #fff;
  font-size: 14px;
  text-decoration: none;
  opacity: 0.9;

  &:hover {
    text-decoration: underline;
  }

  @media (max-width: 480px) {
    bottom: 16px;
    left: 16px;
    font-size: 12px;
  }
`;
