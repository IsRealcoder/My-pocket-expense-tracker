import { useEffect, useState } from 'react'
import ExpenseForm from './components/ExpenseForm.jsx'
import ExpenseList from './components/ExpenseList.jsx'
import Summary from './components/Summary.jsx'

const STORAGE_KEY = 'pocket-expense-tracker-expenses'

function loadExpenses() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      return JSON.parse(saved)
    }
  } catch (error) {
    // fall through to sample data
  }
  return [
    { id: 'sample-1', description: 'Bread', amount: 1500, category: 'Food' },
    { id: 'sample-2', description: 'Bus fare', amount: 800, category: 'Transport' },
  ]
}

function App() {
  const [expenses, setExpenses] = useState(loadExpenses)
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
  }, [expenses])

  const addExpense = (expense) => {
    setExpenses([...expenses, expense])
  }

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id))
  }

  const visibleExpenses =
    filter === 'All'
      ? expenses
      : expenses.filter((expense) => expense.category === filter)

  return (
    <div className="app">
      <header className="app-header">
        <h1>Pocket Expense Tracker</h1>
        <p>Keep an eye on what you spend</p>
      </header>

      <main className="app-main">
        <Summary expenses={expenses} />

        <section className="filter-bar">
          <label htmlFor="category-filter">Filter by category</label>
          <select
            id="category-filter"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Bills">Bills</option>
            <option value="Other">Other</option>
          </select>
        </section>

        <ExpenseForm onAddExpense={addExpense} />
        <ExpenseList
          expenses={visibleExpenses}
          filter={filter}
          onDeleteExpense={deleteExpense}
        />
      </main>
    </div>
  )
}

export default App
