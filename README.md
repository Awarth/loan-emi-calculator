# Loan EMI Calculator

A small React + TypeScript web app that calculates monthly EMI and total interest from loan amount, annual interest rate, and tenure.

## Features

- Inputs for loan amount, annual interest rate (%), and tenure (months)
- Inline validation for empty, invalid, and out-of-range values
- Live monthly EMI and total interest (plus total payment) when inputs are valid

## Formula

Reducing-balance EMI:

```
r = annualRate / 12 / 100
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

If the rate is `0`, EMI is `P / n`. Total interest is `(EMI × n) − P`.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Stack

- Vite
- React 19
- TypeScript
