import { calculateInvestmentResults, formatter } from "../util/investment";
import { Table } from "./table";

export default function Results({ input }) {
  const { annualData, totalInvested, totalInterest, finalValue } = calculateInvestmentResults(input);

  if (!input || Number(input.duration) <= 0) {
    return <p className="center">Please enter a duration greater than zero.</p>;
  }

  return (
    <section id="result">
      <div className="center">
        <h2>Investment Results</h2>
        <p>After {input.duration} years, your investment is estimated to grow to:</p>
        <h3>{formatter.format(finalValue)}</h3>
      </div>

      <div className="center" style={{ margin: "1rem 0" }}>
        <strong>Total Invested:</strong> {formatter.format(totalInvested)} &nbsp;|&nbsp;
        <strong>Total Interest:</strong> {formatter.format(totalInterest)}
      </div>

      <Table annualData={annualData} />
    </section>
  );
}