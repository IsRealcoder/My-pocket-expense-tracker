function Summary({ expenses }) {
  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  )

  return (
    <section className="summary">
      <div className="summary-card">
        <span className="summary-label">Total spent</span>
        <span className="summary-value">₦{total.toLocaleString()}</span>
      </div>
      <div className="summary-card">
        <span className="summary-label">Number of expenses</span>
        <span className="summary-value">{expenses.length}</span>
      </div>
    </section>
  )
}

export default Summary
