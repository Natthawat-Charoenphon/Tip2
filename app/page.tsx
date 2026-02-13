'use client'
import { useState } from 'react'

export default function Calculator() {
  const [bill, setBill] = useState<string>('')
  const [tipPercent, setTipPercent] = useState<string>('')
  const [total, setTotal] = useState<number | null>(null)

  const handleCalculate = () => {
    const billNumber = Number(bill)
    const tipNumber = Number(tipPercent)

    if (isNaN(billNumber) || isNaN(tipNumber)) {
      alert('Please enter valid numbers')
      return
    }

    const result = billNumber + billNumber * (tipNumber / 100)
    setTotal(result)
  }

  return (
    <div>
      <h1>Tip Calculator</h1>

      <div>
        <label>Bill Amount</label>
        <input
          type="text"
          value={bill}
          onChange={(e) => setBill(e.target.value)}
        />
      </div>

      <div>
        <label>Tip (%)</label>
        <input
          type="text"
          value={tipPercent}
          onChange={(e) => setTipPercent(e.target.value)}
        />
      </div>

      <button onClick={handleCalculate}>
        Calculate
      </button>

      <div>
        <p>Total:</p>
        <p>{total !== null ? total : '-'}</p>
      </div>
    </div>
  )
}
