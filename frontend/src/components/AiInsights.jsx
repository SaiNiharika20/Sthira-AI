
import { useEffect, useState } from "react";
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
  CartesianGrid
} from "recharts";

const API_URL = "http://localhost:8080/api/ai/insights";

const COLORS = ["#3B82F6", "#8B5CF6", "#06B6D4", "#F59E0B", "#10B981"];

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value || 0);
}

export default function AiInsights() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load AI insights.");
        }
        return response.json();
      })
      .then((result) => {
        setData(result);
        setError("");
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="ai-loading">Analyzing your family finances...</div>;
  }

  if (error || !data) {
    return (
      <div className="ai-error">
        {error || "No financial data available."}
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  const projectionData = [
    {
      period: "3 Months",
      savings: data.savingsProjections.threeMonths
    },
    {
      period: "6 Months",
      savings: data.savingsProjections.sixMonths
    },
    {
      period: "12 Months",
      savings: data.savingsProjections.twelveMonths
    }
  ];

  const categoryData = Object.entries(data.categorySpending || {}).map(
    ([name, value]) => ({ name, value })
  );

  return (
    <div className="ai-insights-page">

      <div className="ai-page-header">
        <div>
          <span className="ai-label">SMART FINANCIAL INTELLIGENCE</span>
          <h1>AI Financial Insights</h1>
          <p>Understand your family's financial health and plan ahead.</p>
        </div>
        <div className="ai-month">{data.month}</div>
      </div>

      <div className="ai-score-card">
        <div>
          <span className="ai-label">YOUR FINANCIAL HEALTH SCORE</span>
          <h2>{data.financialHealthScore}<small>/100</small></h2>
          <p>
            {data.financialHealthScore >= 80
              ? "Your financial indicators look strong!"
              : data.financialHealthScore >= 60
              ? "You're making progress. Keep improving."
              : "Review your spending and savings habits."}
          </p>
        </div>
        <div className="ai-score-circle">
          <span>{data.financialHealthScore}</span>
          <small>HEALTH SCORE</small>
        </div>
      </div>

      <div className="ai-metrics-grid">

        <div className="ai-metric-card">
          <span>Monthly Income</span>
          <h2>{formatCurrency(data.monthlyIncome)}</h2>
          <small>Your household earnings</small>
        </div>

        <div className="ai-metric-card">
          <span>Monthly Expenses</span>
          <h2>{formatCurrency(data.monthlyExpenses)}</h2>
          <small>Your household spending</small>
        </div>

        <div className="ai-metric-card">
          <span>Monthly Savings</span>
          <h2>{formatCurrency(data.monthlySavings)}</h2>
          <small>Your current savings</small>
        </div>

        <div className="ai-metric-card">
          <span>Savings Rate</span>
          <h2>{data.savingsRate}%</h2>
          <small>Percentage of income saved</small>
        </div>

      </div>

      <div className="ai-section-card">
        <h2>Future Savings Projections</h2>
        <p>Estimated savings if your current monthly savings continue.</p>

        <div className="ai-projection-grid">
          <div>
            <span>3 Months</span>
            <h3>{formatCurrency(data.savingsProjections.threeMonths)}</h3>
          </div>
          <div>
            <span>6 Months</span>
            <h3>{formatCurrency(data.savingsProjections.sixMonths)}</h3>
          </div>
          <div>
            <span>12 Months</span>
            <h3>{formatCurrency(data.savingsProjections.twelveMonths)}</h3>
          </div>
        </div>

        <div className="ai-chart">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={projectionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="period" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Bar dataKey="savings" fill="#3B82F6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="ai-two-column">

        <div className="ai-section-card">
          <h2>Expense Breakdown</h2>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p>No expense categories available.</p>
          )}
        </div>

        <div className="ai-section-card">
          <h2>Smart Financial Insights</h2>
          <div className="ai-insight-list">
            {data.insights.map((insight, index) => (
              <div className="ai-insight-item" key={index}>
                <span>✦</span>
                <p>{insight}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      <div className="ai-budget-card">
        <h2>Monthly Budget Performance</h2>
        <div className="ai-budget-info">
          <span>Budget: {formatCurrency(data.monthlyBudget)}</span>
          <span>{data.budgetUsage}% used</span>
        </div>
        <div className="ai-progress-track">
          <div
            className="ai-progress-fill"
            style={{
              width: `${Math.min(data.budgetUsage, 100)}%`
            }}
          />
        </div>
        <p>
          {data.monthlyBudget > 0
            ? `Remaining budget: ${formatCurrency(
                data.monthlyBudget - data.monthlyExpenses
              )}`
            : "Set a monthly budget to track your progress."}
        </p>
      </div>

      <div className="ai-disclaimer">
        Projections are estimates based on current monthly savings.
        Actual savings may vary.
      </div>

    </div>
  );
}
