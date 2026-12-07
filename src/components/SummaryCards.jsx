
import React from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Wallet,
  PiggyBank
} from "lucide-react";

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

export default function SummaryCards({
  income, expense, balance
}) {
  const savings =
    income > 0 ? Math.round((balance / income) * 100) : 0;

  const cards = [
    {
      title: "Total income",
      value: money(income),
      note: "Money received this month",
      icon: ArrowDownLeft,
      tone: "green"
    },
    {
      title: "Total expenses",
      value: money(expense),
      note: "Money spent this month",
      icon: ArrowUpRight,
      tone: "rose"
    },
    {
      title: "Available balance",
      value: money(balance),
      note: "Income minus expenses",
      icon: Wallet,
      tone: "violet"
    },
    {
      title: "Savings rate",
      value: `${savings}%`,
      note: "Of your monthly income",
      icon: PiggyBank,
      tone: "amber"
    }
  ];

  return (
    <section className="summary-grid" aria-label="Monthly summary">
      {cards.map(({ title, value, note, icon: Icon, tone }) => (
        <article className="summary-card" key={title}>
          <div className="summary-card-top">
            <span>{title}</span>
            <span className={`summary-icon ${tone}`}>
              <Icon size={19} />
            </span>
          </div>

          <strong className="summary-value">{value}</strong>
          <small>{note}</small>
        </article>
      ))}
    </section>
  );
}
