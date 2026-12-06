function ExpenseItem({ expense, onDelete }) {
  return (
    <li className="expense-item">
      <div className="expense-info">
        <span className="expense-description">{expense.description}</span>
        <span className="expense-category">{expense.category}</span>
      </div>
      <span className="expense-amount">₦{expense.amount.toLocaleString()}</span>
      <button
        type="button"
        className="delete-button"
        onClick={() => onDelete(expense.id)}
        aria-label={`Delete ${expense.description}`}
      >
        Delete
      </button>
    </li>
  )
}

export default ExpenseItem
