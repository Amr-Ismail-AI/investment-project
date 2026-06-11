// This function expects a JS object as an argument
// The object should contain the following properties
// - initialInvestment: The initial investment amount
// - annualInvestment: The amount invested every year
// - expectedReturn: The expected (annual) rate of return
// - duration: The investment duration (time frame)
export function calculateInvestmentResults({
  initialInvestment,
  annualInvestment,
  expectedReturn,
  duration,
}) {
  const annualData = [];
  let investmentValue = Number(initialInvestment) || 0;
  let totalInvested = investmentValue;
  let totalInterest = 0;

  for (let i = 0; i < Number(duration); i++) {
    const interestEarnedInYear = investmentValue * (Number(expectedReturn) / 100);
    totalInterest += interestEarnedInYear;
    investmentValue += interestEarnedInYear + Number(annualInvestment);
    totalInvested += Number(annualInvestment);

    annualData.push({
      year: i + 1,
      annualInvestment: Number(annualInvestment),
      interestEarnedInYear,
      valueEndOfYear: investmentValue,
      totalInvested,
      totalInterest,
    });
  }

  return {
    annualData,
    totalInvested,
    totalInterest,
    finalValue: investmentValue,
  };
}

// The browser-provided Intl API is used to prepare a formatter object
// This object offers a "format()" method that can be used to format numbers as currency
// Example Usage: formatter.format(1000) => yields "$1,000"
export const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});
