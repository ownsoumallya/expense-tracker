
import React, { useEffect, useMemo, useState } from "react";
import { CalendarDays, Sparkles } from "lucide-react";
import Navbar from "./components/Navbar.jsx";
import SummaryCards from "./components/SummaryCards.jsx";
import TransactionForm from "./components/TransactionForm.jsx";
import TransactionList from "./components/TransactionList.jsx";
import Filters from "./components/Filters.jsx";
import ExpenseCharts from "./components/ExpenseCharts.jsx";
import "./App.css";

const STORAGE_KEY = "moneta-expense-tracker-v1";

const currentMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

const sampleTransactions = [
  { id: "sample-1", title: "Monthly salary", amount: 42000, type: "income", category: "Salary", date: `${currentMonth()}-01` },
  { id: "sample-2", title: "Groceries", amount: 2450, type: "expense", category: "Food", date: `${currentMonth()}-03` },
  { id: "sample-3", title: "Metro and cab", amount: 850, type: "expense", category: "Travel", date: `${currentMonth()}-05` },
  { id: "sample-4", title: "Freelance work", amount: 6500, type: "income", category: "Freelance", date: `${currentMonth()}-08` },
  { id: "sample-5", title: "Electricity bill", amount: 1650, type: "expense", category: "Bills", date: `${currentMonth()}-10` },
  { id: "sample-6", title: "Dinner with friends", amount: 1100, type: "expense", category: "Food", date: `${currentMonth()}-12` }
];

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === null ? sampleTransactions : JSON.parse(saved);
    } catch {
      return sampleTransactions;
    }
  });

  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [type, setType] = useState("all");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const monthlyTransactions = useMemo(
    () => transactions.filter((item) => item.date.startsWith(selectedMonth)),
    [transactions, selectedMonth]
  );

  const income = monthlyTransactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expense = monthlyTransactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const balance = income - expense;

  const filteredTransactions = useMemo(() => {
    return monthlyTransactions
      .filter((item) => item.title.toLowerCase().includes(search.toLowerCase()))
      .filter((item) => category === "all" || item.category === category)
      .filter((item) => type === "all" || item.type === type)
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [monthlyTransactions, search, category, type]);

  const addTransaction = (transaction) => {
    setTransactions((previous) => [transaction, ...previous]);
  };

  const deleteTransaction = (id) => {
    setTransactions((previous) => previous.filter((item) => item.id !== id));
  };

  const exportCSV = () => {
    const headings = ["Title", "Amount", "Type", "Category", "Date"];

    const quote = (value) =>
      `"${String(value).replace(/"/g, '""')}"`;

    const rows = monthlyTransactions.map((item) => [
      item.title,
      item.amount,
      item.type,
      item.category,
      item.date
    ]);

    const csv = [headings, ...rows]
      .map((row) => row.map(quote).join(","))
      .join("\r\n");

    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `moneta-transactions-${selectedMonth}.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const monthLabel = new Date(`${selectedMonth}-01T00:00:00`)
    .toLocaleDateString("en-IN", {
      month: "long",
      year: "numeric"
    });

  return (
    <div className="app-shell">
      <Navbar onExport={exportCSV} />

      <main className="dashboard">
        <section className="welcome-row">
          <div>
            <p className="eyebrow">YOUR FINANCIAL SPACE</p>
            <h1>Good money habits start here.</h1>
            <p className="muted">
              A thoughtful overview of your income, spending and savings.
            </p>
          </div>

          <label className="month-control">
            <CalendarDays size={17} />
            <span>{monthLabel}</span>
            <input
              aria-label="Choose month"
              type="month"
              value={selectedMonth}
              onChange={(e) => {
                setSelectedMonth(e.target.value);
                setSearch("");
                setCategory("all");
                setType("all");
              }}
            />
          </label>
        </section>

        <SummaryCards
          income={income}
          expense={expense}
          balance={balance}
        />

        <div className="content-layout">
          <div className="main-column">
            <ExpenseCharts transactions={monthlyTransactions} />

            <section className="transactions-area">
              <div className="transactions-title">
                <div>
                  <p className="eyebrow">TRANSACTION HISTORY</p>
                  <h2>Every move, accounted for.</h2>
                  <p className="muted">
                    Search and filter your records for {monthLabel}.
                  </p>
                </div>
              </div>

              <Filters
                search={search}
                setSearch={setSearch}
                category={category}
                setCategory={setCategory}
                type={type}
                setType={setType}
              />

              <TransactionList
                transactions={filteredTransactions}
                onDelete={deleteTransaction}
              />
            </section>
          </div>

          <aside className="side-column">
            <TransactionForm onAdd={addTransaction} />

            <div className="insight-card">
              <span className="insight-icon">
                <Sparkles size={18} />
              </span>
              <p className="eyebrow">A SMALL REMINDER</p>
              <h3>Clarity creates confidence.</h3>
              <p>
                Recording your spending regularly can help you spot patterns
                and make more intentional choices.
              </p>
            </div>
          </aside>
        </div>

        <footer className="footer">
          Made for mindful money management
          <span>·</span>
          Moneta Expense Tracker
        </footer>
      </main>
    </div>
  );
}
