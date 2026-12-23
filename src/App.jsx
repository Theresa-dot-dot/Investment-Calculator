import { useState } from "react"

import { calculateInvestmentResults, formatter } from './util/investment.js';

function App() {

  const [userInput, setUserInput] = useState({

      initialInvestment: 10000,
      annualInvestment: 300,
      expectedReturn: 5.5,
      duration: 12,

  });

  function handleChange(inputIdentifier, newValue) {

    setUserInput((prviousInput) => {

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

  let totalInterest = 0;

  return (
    <>
      {/* HEADER */}
      <header id="header">

        <img
          src="/investment-calculator-logo.png"
          alt="Investment Calculator Logo"
        />

        <h1>React Investment Calculator</h1>

      </header>
    
      {/* USER INPUTS */}
      <section id="user-input">

        <div className="input-group">

          <p>
            <label htmlFor="initialInvestment">
              Initial Investment
            </label>

            <input
              type="number"
              id="initialInvestment"
              value={userInput.initialInvestment}
              onChange={(event) =>
                handleChange(
                  'intialInvestment',
                  Number(event.target.value)
                )
              }
            />
          </p>

          <p>
            <label htmlFor="annualInvestment">
              Annual Investment
            </label>

            <input
              type="number"
              id="annualInvestment"
              value={userInput.annualInvestment}
              onChange={(event) =>
                handleChange(
                  'annualInvestment',
                  Number(event.target.value)
                )
              }
            />
          </p>

        </div>

        <div className="input-group">

          <p>
            <label htmlFor="expectedReturn">
              Expected Return (%)
            </label>

            <input
              type="number"
              id="expectedReturn"
              step="0.1"
              value={userInput.expectedReturn}
              onChange={(event) =>
                handleChange(
                  'expectedReturn',
                  Number(event.target.value)
                )
              }
            />
          </p>

          <p>
            <label htmlFor="duration">
              Duration (Years)
            </label>

            <input
              type="number"
              id="duration"
              min="1"
              step="1"
              value={userInput.duration}
              onChange={(event) =>
                handleChange(
                  'duration',
                  Number(event.target.value)
                )
              }
            />
          </p>

        </div>


      </section>


      {/* ERROR MESSAGE */}
      {!isInputValid &&(
        <p className="error-message">
          Please enter a duration greater than 0.
        </p>
      )}


      {/* Result table */}
      {isInputValid && (

        <table id="result">
          <thread>
            <tr>
              <th>Year</th>
              <th>Investment Value</th>
              <th>Interest (Year)</th>
              <th>Total Interest</th>
              <th>Invested Capital</th>
            </tr>
          </thread>


        <tbody>

          {results.map((yearData) => {
            totalInterest += yearData.interest;


            const investedCapital =
            userInput.initialInvestment +
            userInput.annualInvestment * yearData.year;


            return (

              <tr key={yearData.year}>
                <td>{yearData.year}</td>

                <td>
                  {formatter.format(yearData.valueEndOfYear)}
                </td>

                <td>
                  {formatter.format(yearData.interest)}
                </td>

                <td>
                  {formatter.format(totalInterest)}
                </td>

                <td>
                  {formatter.format(investedCapital)}
                </td>

              </tr>

            );

          })}


        </tbody>


        </table>


      )}

    
    </>
  );

  return (
    <h1>React Investment Calculator</h1>
  )
}

export default App
