import { GuessInputContainer, TextInput, Button } from "../styles/GlobalStyles";

const GuessInput = ({ guess, setGuess, takeGuess }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    takeGuess();
  };

  return (
    <form onSubmit={handleSubmit}>
      <GuessInputContainer>
        <TextInput
          type="text"
          placeholder="Enter your guess here"
          onChange={(e) => setGuess(e.target.value)}
          value={guess}
        />
        <Button style={{ marginTop: "0" }}>Guess</Button>
      </GuessInputContainer>
    </form>
  );
};

export default GuessInput;
