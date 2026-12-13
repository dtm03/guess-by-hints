import { GuessForm, TextInput, Button } from "../styles/GlobalStyles";

const GuessInput = ({ guess, setGuess, takeGuess }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    takeGuess();
  };

  return (
    <GuessForm onSubmit={handleSubmit}>
      <TextInput
        type="text"
        placeholder="Enter your guess here"
        onChange={(e) => setGuess(e.target.value)}
        value={guess}
      />
      <Button>Guess</Button>
    </GuessForm>
  );
};

export default GuessInput;
