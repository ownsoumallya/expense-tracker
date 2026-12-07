# Moneta — Expense Tracker

A responsive React single-page expense tracker built with Vite, Recharts and Lucide icons.

## Features
- Add income and expense transactions with controlled form inputs
- Delete transactions
- Monthly income, expense, balance and savings-rate summary
- Month selector, category filter, type filter and search
- Pie chart for expenses by category
- Bar chart comparing income and expenses
- Line chart for daily expense trend
- Export the selected month's transactions as CSV
- Persist transactions in browser LocalStorage
- Responsive layout for desktop, tablet and mobile

## Run locally
Open a terminal in this `exp` folder and run:

```bash
npm install
npm run dev
```

Open the localhost URL printed by Vite.

To check a production build:

```bash
npm run build
```

## Notes
The app starts with a few sample transactions for the current month. You can delete them and add your own. Data is stored in this browser's LocalStorage.
