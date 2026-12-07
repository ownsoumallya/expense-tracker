
import React, { useState } from "react";
import {
  Plus,
  ArrowUpRight,
  ArrowDownLeft
} from "lucide-react";

const expenseCategories = [
  "Food", "Travel", "Shopping", "Bills",
  "Health", "Education", "Entertainment", "Other"
];

const incomeCategories = [
  "Salary", "Freelance", "Business",
  "Investment", "Gift", "Other"
];

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export default function TransactionForm({ onAdd }) {
  const [type, setType] = useState("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(today());
  const [error, setError] = useState("");

  const changeType = (nextType) => {
    setType(nextType);
    setCategory(nextType === "income" ? "Salary" : "Food");
  };

  const submit = (event) => {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (!title.trim()) {
      setError("Please enter a transaction name.");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Enter an amount greater than zero.");
      return;
    }

    if (!date) {
      setError("Please choose a date.");
      return;
    }

    onAdd({
      id: globalThis.crypto?.randomUUID?.() ??
        `${Date.now()}-${Math.random()}`,
      title: title.trim(),
      amount: numericAmount,
      type,
      category,
      date
    });

    setTitle("");
    setAmount("");
    setDate(today());
    setError("");
  };

  return (
    <section className="panel form-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">NEW RECORD</p>
          <h2>Add transaction</h2>
          <p className="muted">
            Capture money coming in or going out.
          </p>
        </div>

        <span className="heading-symbol">
          <Plus size={19} />
        </span>
      </div>

      <form onSubmit={submit}>
        <label>Transaction type</label>

        <div className="type-toggle">
          <button
            type="button"
            className={type === "expense" ? "selected expense-selected" : ""}
            onClick={() => changeType("expense")}
          >
            <ArrowUpRight size={16} /> Expense
          </button>

          <button
            type="button"
            className={type === "income" ? "selected income-selected" : ""}
            onClick={() => changeType("income")}
          >
            <ArrowDownLeft size={16} /> Income
          </button>
        </div>

        <label htmlFor="transaction-title">Name</label>
        <input
          id="transaction-title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError("");
          }}
          placeholder="e.g. Weekly groceries"
          maxLength={80}
        />

        <label htmlFor="transaction-amount">Amount (₹)</label>
        <input
          id="transaction-amount"
          type="number"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value);
            setError("");
          }}
          placeholder="0.00"
        />

        <label htmlFor="transaction-category">Category</label>
        <select
          id="transaction-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {(type === "income" ? incomeCategories : expenseCategories)
            .map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
        </select>

        <label htmlFor="transaction-date">Date</label>
        <input
          id="transaction-date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        {error && (
          <p className="form-error" role="alert">{error}</p>
        )}

        <button
          className="button button-primary submit-button"
          type="submit"
        >
          <Plus size={17} /> Add transaction
        </button>
      </form>
    </section>
  );
}
