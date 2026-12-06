import ExpenseItem from './ExpenseItem.jsx'

function ExpenseList({ expenses, filter, onDeleteExpense }) {
  return (
    <section className="expense-list">
      <h2>
        {filter === 'All' ? 'Your expenses' : `${filter} expenses`}
      </h2>
      {expenses.length === 0 ? (
        <p className="empty-message">
          No expenses here yet. Add one above!
        </p>
      ) : (
        <ul>
          {expenses.map((expense) => (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              onDelete={onDeleteExpense}
            />
          ))}
        </ul>
      )}
    </section>
  )
}

export default ExpenseList
