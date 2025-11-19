import transactions from '../../data/transactions.json'

export function TransactionsList() {
  const transactionsReleased = transactions.map((t, descrition) => {
    return (
      <div key={t.description} className="grid grid-cols-3 items-center gap-2 py-1">
        <p className="text-sm text-neutral-text">{t.description}</p>
        <p className="text-xs text-neutral-text">{t.amount}</p>
        <p className="text-xs text-neutral-text">{t.date}</p>
      </div>
    )
  })

  return (
    <div className="space-y-2">{transactionsReleased}</div>
  )
}