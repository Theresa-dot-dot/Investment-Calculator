
import { formatter } from "../util/investment";

export default function Results({ results, userInput }) {

    return (

            <table id="result">
            <thead>
                <tr>
                    <th>Year</th>
                    <th>Investment Value</th>
                    <th>Interest (Year)</th>
                    <th>Total Interest</th>
                    <th>Invested Capital</th>
                </tr>
            </thead>


            <tbody>

            {results.map((yearData, index) => {

                const totalInterest = results
                .slice(0, index +1)
                .reduce((total, year) => total + year.interest, 0)
                /*totalInterest += yearData.interest;*/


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

        );

    
}