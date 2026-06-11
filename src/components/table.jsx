import { formatter } from "../util/investment";

export function Table({ annualData }) {
  if (!annualData || annualData.length === 0) {
    return <p className="center">Enter your input values to see the investment details.</p>;
  }

  return (
    <div className="result-table">
      <table>
        <thead>
          <tr>
            <th>Year</th>
            <th>Annual Investment</th>
            <th>Interest Earned</th>
            <th>Total Value</th>
          </tr>
        </thead>
        <tbody>
          {annualData.map((row) => (
            <tr key={row.year}>
              <td>{row.year}</td>
              <td>{formatter.format(row.annualInvestment)}</td>
              <td>{formatter.format(row.interestEarnedInYear)}</td>
              <td>{formatter.format(row.valueEndOfYear)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}