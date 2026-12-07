import { useMemo, useState, type ChangeEvent } from 'react'
import { calculateEmi, formatCurrency } from '../utils/emi'
import './EmiCalculator.css'

type FieldErrors = {
  amount?: string
  rate?: string
  tenure?: string
}

function parseNumber(value: string): number | null {
  if (value.trim() === '') return null
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

export function EmiCalculator() {
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('')
  const [tenure, setTenure] = useState('')
  const [touched, setTouched] = useState({
    amount: false,
    rate: false,
    tenure: false,
  })

  const errors = useMemo<FieldErrors>(() => {
    const next: FieldErrors = {}

    const principal = parseNumber(amount)
    if (amount.trim() === '') {
      next.amount = 'Loan amount is required'
    } else if (principal === null) {
      next.amount = 'Enter a valid number'
    } else if (principal <= 0) {
      next.amount = 'Loan amount must be greater than 0'
    }

    const annualRate = parseNumber(rate)
    if (rate.trim() === '') {
      next.rate = 'Interest rate is required'
    } else if (annualRate === null) {
      next.rate = 'Enter a valid number'
    } else if (annualRate < 0) {
      next.rate = 'Interest rate cannot be negative'
    }

    const tenureMonths = parseNumber(tenure)
    if (tenure.trim() === '') {
      next.tenure = 'Tenure is required'
    } else if (tenureMonths === null) {
      next.tenure = 'Enter a valid number'
    } else if (!Number.isInteger(tenureMonths) || tenureMonths < 1) {
      next.tenure = 'Tenure must be a whole number of at least 1 month'
    }

    return next
  }, [amount, rate, tenure])

  const isValid = Object.keys(errors).length === 0

  const result = useMemo(() => {
    if (!isValid) return null

    return calculateEmi({
      principal: Number(amount),
      annualRate: Number(rate),
      tenureMonths: Number(tenure),
    })
  }, [amount, rate, tenure, isValid])

  const markTouched = (field: keyof typeof touched) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const onAmountChange = (e: ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value)
  }

  const onRateChange = (e: ChangeEvent<HTMLInputElement>) => {
    setRate(e.target.value)
  }

  const onTenureChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTenure(e.target.value)
  }

  return (
    <section className="calculator" aria-labelledby="emi-title">
      <header className="calculator-header">
        <h1 id="emi-title">EMI Calculator</h1>
        <p>Estimate your monthly payment from amount, rate, and tenure.</p>
      </header>

      <form className="calculator-form" onSubmit={(e) => e.preventDefault()} noValidate>
        <div className="field">
          <label htmlFor="loan-amount">Loan amount (₹)</label>
          <input
            id="loan-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            placeholder="5,00,000"
            value={amount}
            onChange={onAmountChange}
            onBlur={() => markTouched('amount')}
            aria-invalid={touched.amount && Boolean(errors.amount)}
            aria-describedby={errors.amount ? 'amount-error' : undefined}
          />
          {touched.amount && errors.amount ? (
            <p id="amount-error" className="error" role="alert">
              {errors.amount}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="interest-rate">Interest rate (% p.a.)</label>
          <input
            id="interest-rate"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            placeholder="8.5"
            value={rate}
            onChange={onRateChange}
            onBlur={() => markTouched('rate')}
            aria-invalid={touched.rate && Boolean(errors.rate)}
            aria-describedby={errors.rate ? 'rate-error' : undefined}
          />
          {touched.rate && errors.rate ? (
            <p id="rate-error" className="error" role="alert">
              {errors.rate}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="tenure">Tenure (months)</label>
          <input
            id="tenure"
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            placeholder="60"
            value={tenure}
            onChange={onTenureChange}
            onBlur={() => markTouched('tenure')}
            aria-invalid={touched.tenure && Boolean(errors.tenure)}
            aria-describedby={errors.tenure ? 'tenure-error' : undefined}
          />
          {touched.tenure && errors.tenure ? (
            <p id="tenure-error" className="error" role="alert">
              {errors.tenure}
            </p>
          ) : null}
        </div>
      </form>

      <div className="calculator-results" aria-live="polite">
        {result ? (
          <div key={`${amount}-${rate}-${tenure}`} className="results-panel">
            <div className="result-primary">
              <span className="result-label">Monthly EMI</span>
              <span className="result-value">{formatCurrency(result.monthlyEmi)}</span>
            </div>
            <div className="result-secondary">
              <div>
                <span className="result-label">Total interest</span>
                <span className="result-value-sm">
                  {formatCurrency(result.totalInterest)}
                </span>
              </div>
              <div>
                <span className="result-label">Total payment</span>
                <span className="result-value-sm">
                  {formatCurrency(result.totalPayment)}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <p className="results-placeholder">
            Enter valid details to see your EMI.
          </p>
        )}
      </div>
    </section>
  )
}

export default EmiCalculator
