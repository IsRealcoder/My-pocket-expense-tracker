import { useState } from 'react'

function ExpenseForm({ onAddExpense }) {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (description.trim() === '') {
      setError('Please enter a description.')
      return
    }

    if (amount === '' || Number(amount) <= 0) {
      setError('Please enter an amount greater than zero.')
      return
    }

    setError('')

    onAddExpense({
      id: crypto.randomUUID(),
      description: description.trim(),
      amount: Number(amount),
      category,
    })

    setDescription('')
    setAmount('')
    setCategory('Food')
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2>Add an expense</h2>

      <div className="form-fields">
        <label>
          Description
          <input
            type="text"
            placeholder="e.g. Bread"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>

        <label>
          Amount
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </label>

        <label>
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Bills">Bills</option>
            <option value="Other">Other</option>
          </select>
        </label>
      </div>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" className="add-button">
        Add expense
      </button>
    </form>
  )
}

export default ExpenseForm
