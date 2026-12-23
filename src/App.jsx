import { useState } from "react"

import Header from "./components/Header.jsx";
import UserInput from "./components/UserInput.jsx";
import Results from "./components/Results.jsx";

import { calculateInvestmentResults } from './util/investment.js';

function App() {

  const [userInput, setUserInput] = useState({

      initialInvestment: 10000,
      annualInvestment: 300,
      expectedReturn: 5.5,
      duration: 12,

  });

  function handleChange(inputIdentifier, newValue) {

    setUserInput((previousInput) => {

      return {
        ...previousInput,
        [inputIdentifier]: newValue,
      };
    });
  }

  const isInputValid = userInput.duration >= 1;

  const results = isInputValid
    ? calculateInvestmentResults(userInput)
    : [];


  return (
    <>

      <Header />

      <UserInput

        userInput={userInput}
        onChange={handleChange}

      />

      {/* ERROR MESSAGE */}
      {!isInputValid &&(
        <p className="error-message">
          Please enter a duration greater than 0.
        </p>
      )}

      {isInputValid && (
        <Results
          results={results}
          userInput={userInput}
        />
      )}

    
    </>
  );

}

export default App
