import styled from "styled-components";

const GradientBackground = styled.div`
  position: absolute;
  inset: 0;
  background: radial-gradient(
    60% 60% at 50% 50%,
    ${(props) => props.color1} 0%,
    ${(props) => props.color2} 100%
  );
  z-index: -1;
`;

export default GradientBackground;
