
import React from "react";
import { Trash2, ReceiptText } from "lucide-react";

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  }).format(value);

const prettyDate = (value) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

export default function TransactionList({
  transactions, onDelete
}) {
  return (
    <section className="panel transactions-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR ACTIVITY</p>
          <h2>Recent transactions</h2>
          <p className="muted">
            A clear view of where your money moves.
          </p>
        </div>

        <span className="record-count">
          {transactions.length} records
        </span>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Transaction</th>
              <th>Category</th>
              <th>Date</th>
              <th>Type</th>
              <th className="align-right">Amount</th>
              <th aria-label="Actions"></th>
            </tr>
          </thead>

          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan="6">
                  <div className="empty-state">
                    <ReceiptText size={30} />
                    <strong>No transactions found</strong>
                    <span>
                      Try another filter or add a new transaction.
                    </span>
                  </div>
                </td>
              </tr>
            ) : (
              transactions.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="transaction-name">
                      <span className={`transaction-dot ${item.type}`} />
                      {item.title}
                    </div>
                  </td>

                  <td>
                    <span className="category-pill">
                      {item.category}
                    </span>
                  </td>

                  <td>{prettyDate(item.date)}</td>

                  <td>
                    <span className={`type-pill ${item.type}`}>
                      {item.type}
                    </span>
                  </td>

                  <td className={`amount-cell ${item.type} align-right`}>
                    {item.type === "income" ? "+" : "−"}
                    {money(item.amount)}
                  </td>

                  <td>
                    <button
                      className="icon-button delete-button"
                      aria-label={`Delete ${item.title}`}
                      title="Delete transaction"
                      onClick={() => onDelete(item.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
