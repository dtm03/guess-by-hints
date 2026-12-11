import styled from "styled-components";

export const Container = styled.div`
  height: 100vh;
  height: 100dvh;
  display: flex;
  flex-direction: column;
  justify-content: ${(props) => props.justifyContent || "flex-start"};
  align-items: center;
  position: relative;
  overflow: hidden;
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
  padding: 88px 16px 64px;
  box-sizing: border-box;
  -webkit-overflow-scrolling: touch;

  @media (max-width: 480px) {
    padding: 72px 12px 56px;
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

export const Title = styled.div`
  font-size: 64px;
  font-weight: 800;
  color: #fff;
  font-family: "Mulish", sans-serif;
  text-align: center;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);

  @media (max-width: 480px) {
    font-size: 24px;
  }
`;

export const Score = styled.h1`
  font-size: clamp(2rem, 8vw, 3rem);
  font-weight: 800;
  color: #d5d0cd;
  font-family: "Mulish", sans-serif;
  margin: 0 0 4px;
  line-height: 1;
  flex-shrink: 0;
`;

export const RemainingGuesses = styled.p`
  font-size: 14px;
  color: #d5d0cd;
  font-family: "Mulish", sans-serif;
  font-weight: 600;
  margin: 0;
  flex-shrink: 0;

  @media (max-width: 480px) {
    font-size: 13px;
  }
`;

export const HintsMeta = styled.p`
  font-size: 14px;
  color: #d5d0cd;
  font-family: "Mulish", sans-serif;
  font-weight: 400;
  margin: 0;
  opacity: 0.95;
  flex-shrink: 0;

  @media (max-width: 480px) {
    font-size: 13px;
  }
`;

export const AnswerReveal = styled.p`
  margin: 12px 0 20px;
  font-size: 18px;
  color: #fff;
  font-family: "Mulish", sans-serif;
  font-weight: 700;
  text-align: center;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);

  @media (max-width: 480px) {
    font-size: 16px;
    margin-top: 12px;
  }
`;

export const MovieReveal = AnswerReveal;

export const HintList = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: clamp(12px, 2.8vh, 20px);
  margin: 0;
  flex-shrink: 0;
`;

export const Hint = styled.p`
  font-size: clamp(14px, 2vh, 16px);
  margin: 0;
  color: #fff;
  font-family: "Mulish", sans-serif;
  text-align: center;
  line-height: 1.45;
  padding: 0 12px;

  @media (max-width: 480px) {
    line-height: 1.4;
  }
`;

// Updated GuessInputContainer
export const GuessInputContainer = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #d5d0cd;
  padding: 5px 5px 5px 24px;
  border-radius: 40px;
  background-color: #fff;
  margin: 0 12px;
  width: 90%;
  max-width: 400px;
  flex-shrink: 0;

  @media (max-width: 480px) {
    margin: 0 12px;
    padding: 5px 10px 5px 16px;
    width: 80%;
    max-width: 280px;
    min-height: 40px; /* Changed from fixed height */
    align-items: stretch; /* Ensure both elements take full height */
  }
`;

// Updated Button with box-sizing and better mobile handling
export const Button = styled.button`
  background-color: ${(props) => props.bgColor || "#7899D4"};
  color: #fff;
  border: none;
  border-radius: ${(props) => props.borderRadius || "40px"};
  padding: ${(props) => props.padding || "15px 25px"};
  font-size: ${(props) => props.fontSize || "18px"};
  font-family:
    "Mulish",
    -apple-system,
    BlinkMacSystemFont,
    sans-serif;
  font-weight: 800;
  cursor: pointer;
  margin-top: ${(props) => props.marginTop || "40px"};
  transition: background-color 0.3s ease;
  box-sizing: border-box; /* Added this */
  flex-shrink: 0; /* Prevent button from shrinking */
  align-self: center; /* Explicit alignment */

  &:hover {
    opacity: 0.9;
  }

  &:active {
    transform: scale(0.98);
  }

  @media (max-width: 480px) {
    padding: 10px 20px 10px 20px; /* Slightly reduced to fit better */
    font-size: 14px;
    min-width: 60px; /* Reduced from 100px */
  }
`;

// Updated GuessInput with better mobile handling
export const GuessInput = styled.input`
  flex: 1;
  font-size: 16px;
  color: #738296;
  font-family:
    "Mulish",
    -apple-system,
    BlinkMacSystemFont,
    sans-serif;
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
  color: #fff;
  font-family: "Mulish", sans-serif;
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
  font-family: "Mulish", sans-serif;
  font-size: 0.9rem;
  line-height: 1.45;
  text-align: center;
  z-index: 1;
  opacity: 0.95;
`;

export const StatsBar = styled.div`
  position: absolute;
  top: 12px;
  left: 16px;
  right: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 40px;
  padding: 8px 24px;
  color: #fff;
  font-family: "Mulish", sans-serif;
  font-weight: 600;
  font-size: 14px;
  z-index: 10;

  @media (max-width: 480px) {
    padding: 6px 16px;
    font-size: 11px;
    border-radius: 28px;
    top: 8px;
    left: 10px;
    right: 10px;
  }
`;

export const StatItem = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  text-align: center;
  min-width: 0;

  &.title-with-icon {
    flex-direction: row;
    align-items: center;
    gap: 12px;

    @media (max-width: 480px) {
      gap: 6px;
    }

    img {
      @media (max-width: 768px) {
        width: 60px !important;
        height: 60px !important;
        margin-right: 8px !important;
      }

      @media (max-width: 480px) {
        width: 40px !important;
        height: 40px !important;
        margin-right: 4px !important;
        border-radius: 20px !important;
      }
    }
  }

  @media (max-width: 480px) {
    gap: 1px;
    min-width: 60px;
  }
`;

export const StatLabel = styled.span`
  font-size: 12px;
  opacity: 0.8;
  text-align: center;
  white-space: nowrap;

  @media (max-width: 480px) {
    font-size: 12px;
  }
`;

export const StatValue = styled.span`
  font-size: 16px;
  font-weight: 800;
  text-align: center;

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

export const StyledAvatar = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: block;
  object-fit: cover;

  @media (max-width: 480px) {
    width: 50px;
    height: 50px;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
  margin: 0;
  flex-shrink: 0;

  button {
    margin-top: 0 !important;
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
  color: #fff;
  font-family: "Mulish", sans-serif;
  text-align: center;
  margin: 0 0 12px;
  z-index: 1;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
`;

export const HowTo = styled.section`
  width: min(100%, 28rem);
  margin: 0 0 28px;
  padding: 14px 18px;
  box-sizing: border-box;
  z-index: 1;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 16px;

  @media (max-width: 480px) {
    margin-bottom: 16px;
    padding: 12px 14px;
  }
`;

export const HowToList = styled.ol`
  margin: 0;
  padding-left: 1.25rem;
  color: #f3f0ee;
  font-family: "Mulish", sans-serif;
  font-size: 0.95rem;
  line-height: 1.45;
  text-align: left;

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
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  aspect-ratio: 1;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 16px;
  box-sizing: border-box;
  padding: 8px;
  color: #fff;
  transition:
    transform 0.2s ease,
    background 0.2s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    background: rgba(255, 255, 255, 0.2);
  }
`;

export const ModeCardIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(2.25rem, 7vw, 3rem);
  line-height: 1;
`;

export const DemoBanner = styled.div`
  position: absolute;
  top: 52px;
  left: 16px;
  right: 16px;
  z-index: 12;
  padding: 8px 14px;
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.35);
  color: #fff;
  font-family: "Mulish", sans-serif;
  font-size: 12px;
  font-weight: 600;
  text-align: center;
  line-height: 1.35;

  @media (max-width: 480px) {
    top: 44px;
    font-size: 11px;
  }
`;

export const BackLink = styled.a`
  position: absolute;
  bottom: 24px;
  left: 24px;
  top: auto;
  z-index: 11;
  color: #fff;
  font-family: "Mulish", sans-serif;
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
