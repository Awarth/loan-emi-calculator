export type EmiInput = {
  principal: number
  annualRate: number
  tenureMonths: number
}

export type EmiResult = {
  monthlyEmi: number
  totalInterest: number
  totalPayment: number
}

export function calculateEmi({
  principal,
  annualRate,
  tenureMonths,
}: EmiInput): EmiResult {
  if (tenureMonths <= 0) {
    return { monthlyEmi: 0, totalInterest: 0, totalPayment: 0 }
  }

  const monthlyRate = annualRate / 12 / 100

  const monthlyEmi =
    monthlyRate === 0
      ? principal / tenureMonths
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
        (Math.pow(1 + monthlyRate, tenureMonths) - 1)

  const totalPayment = monthlyEmi * tenureMonths
  const totalInterest = totalPayment - principal

  return {
    monthlyEmi,
    totalInterest,
    totalPayment,
  }
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(value)
}
