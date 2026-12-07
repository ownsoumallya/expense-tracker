
import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line
} from "recharts";

const palette = [
  "#7867e8", "#35b49f", "#f2a65a", "#e87991",
  "#5796df", "#aa8be8", "#8eb96f", "#e58b58"
];

const currency = (value) =>
  `₹${Number(value).toLocaleString("en-IN")}`;

export default function ExpenseCharts({ transactions }) {
  const expenses = transactions.filter(
    (item) => item.type === "expense"
  );

  const incomeTotal = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expenseTotal = expenses.reduce(
    (sum, item) => sum + Number(item.amount), 0
  );

  const byCategory = {};

  expenses.forEach((item) => {
    byCategory[item.category] =
      (byCategory[item.category] || 0) + Number(item.amount);
  });

  const pieData = Object.entries(byCategory).map(
    ([name, value]) => ({ name, value })
  );

  const daily = {};

  expenses.forEach((item) => {
    daily[item.date] =
      (daily[item.date] || 0) + Number(item.amount);
  });

  const lineData = Object.entries(daily)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, amount]) => ({
      date: new Date(`${date}T00:00:00`).toLocaleDateString(
        "en-IN",
        { day: "numeric", month: "short" }
      ),
      amount
    }));

  const barData = [
    { name: "Income", amount: incomeTotal },
    { name: "Expenses", amount: expenseTotal }
  ];

  const tooltipStyle = {
    borderRadius: 12,
    border: "1px solid #ececf3",
    boxShadow: "0 8px 25px #20204012"
  };

  return (
    <section className="charts-grid">
      <article className="panel chart-panel">
        <div className="chart-heading">
          <p className="eyebrow">SPENDING BREAKDOWN</p>
          <h2>Expenses by category</h2>
        </div>

        {pieData.length > 0 ? (
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                innerRadius={57}
                outerRadius={88}
                paddingAngle={3}
              >
                {pieData.map((item, index) => (
                  <Cell
                    key={item.name}
                    fill={palette[index % palette.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => currency(value)}
                contentStyle={tooltipStyle}
              />
              <Legend
                iconType="circle"
                wrapperStyle={{ fontSize: 11 }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="chart-empty">
            Add expenses to see your category breakdown.
          </div>
        )}
      </article>

      <article className="panel chart-panel">
        <div className="chart-heading">
          <p className="eyebrow">CASH FLOW</p>
          <h2>Income vs expenses</h2>
        </div>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={barData} barSize={48}>
            <CartesianGrid
              stroke="#f0f0f5"
              strokeDasharray="4 4"
              vertical={false}
            />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#85869a", fontSize: 11 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#85869a", fontSize: 10 }}
              tickFormatter={(v) =>
                v >= 1000 ? `₹${v / 1000}k` : `₹${v}`
              }
            />
            <Tooltip
              formatter={(value) => currency(value)}
              contentStyle={tooltipStyle}
            />
            <Bar dataKey="amount" radius={[7, 7, 0, 0]}>
              {barData.map((item) => (
                <Cell
                  key={item.name}
                  fill={
                    item.name === "Income" ? "#35b49f" : "#e87991"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </article>

      <article className="panel chart-panel line-chart-panel">
        <div className="chart-heading">
          <p className="eyebrow">DAILY ACTIVITY</p>
          <h2>Daily expense trend</h2>
          <p className="muted">
            Your spending across the selected month.
          </p>
        </div>

        {lineData.length > 0 ? (
          <ResponsiveContainer width="100%" height={245}>
            <LineChart data={lineData}>
              <CartesianGrid
                stroke="#f0f0f5"
                strokeDasharray="4 4"
                vertical={false}
              />
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#85869a", fontSize: 10 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#85869a", fontSize: 10 }}
                tickFormatter={(v) =>
                  v >= 1000 ? `₹${v / 1000}k` : `₹${v}`
                }
              />
              <Tooltip
                formatter={(value) => currency(value)}
                contentStyle={tooltipStyle}
              />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#7867e8"
                strokeWidth={3}
                dot={{
                  r: 4,
                  fill: "#7867e8",
                  strokeWidth: 2,
                  stroke: "#fff"
                }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="chart-empty">
            Add expenses to see your daily trend.
          </div>
        )}
      </article>
    </section>
  );
}
