
import React from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

const categories = [
  "Food", "Travel", "Shopping", "Bills", "Health",
  "Education", "Entertainment", "Salary", "Freelance",
  "Business", "Investment", "Gift", "Other"
];

export default function Filters({
  search, setSearch, category, setCategory, type, setType
}) {
  const clear = () => {
    setSearch("");
    setCategory("all");
    setType("all");
  };

  const hasFilters =
    search || category !== "all" || type !== "all";

  return (
    <div className="filters">
      <div className="search-field">
        <Search size={17} />
        <input
          aria-label="Search transactions"
          placeholder="Search transactions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <label className="select-field">
        <SlidersHorizontal size={16} />
        <select
          aria-label="Filter by type"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="all">All types</option>
          <option value="expense">Expenses</option>
          <option value="income">Income</option>
        </select>
      </label>

      <label className="select-field">
        <select
          aria-label="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All categories</option>
          {categories.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </label>

      {hasFilters && (
        <button className="clear-filter" onClick={clear}>
          <X size={14} /> Clear
        </button>
      )}
    </div>
  );
}
