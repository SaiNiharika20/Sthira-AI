
import { useMemo, useState } from 'react';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const COLORS = [
  '#3B82F6',
  '#8B5CF6',
  '#06B6D4',
  '#F59E0B',
  '#10B981',
  '#EC4899',
  '#6366F1'
];

function formatCurrency(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN', {
    maximumFractionDigits: 2
  })}`;
}

function getMonthLabel(month) {
  const [year, monthNumber] = month.split('-');

  return new Date(Number(year), Number(monthNumber) - 1)
    .toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric'
    });
}

function Reports({
  expenses = [],
  monthlyIncome = 0,
  currentMonth,
  incomeRecords = []
}) {

  const [selectedMonth, setSelectedMonth] = useState(currentMonth);

  // Available months for report selection
  const monthOptions = useMemo(() => {

    const months = new Set();

    // Add the latest 12 months
    for (let index = 0; index < 12; index++) {
      const date = new Date();
      date.setDate(1);
      date.setMonth(date.getMonth() - index);

      const month = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, '0')}`;

      months.add(month);
    }

    // Include all months having income records
    incomeRecords.forEach(record => {
      months.add(record.incomeMonth);
    });

    // Include all months having expense records
    expenses.forEach(expense => {
      if (expense.expenseDate) {
        months.add(expense.expenseDate.slice(0, 7));
      }
    });

    return Array.from(months)
      .sort((a, b) => b.localeCompare(a))
      .map(month => ({
        value: month,
        label: getMonthLabel(month)
      }));

  }, [expenses, incomeRecords]);

  // Expenses for selected month
  const selectedExpenses = expenses.filter(
    expense => expense.expenseDate?.startsWith(selectedMonth)
  );

  // Total expenses
  const totalExpenses = selectedExpenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  );

  // Income for selected month
  const selectedIncome =
    selectedMonth === currentMonth
      ? Number(monthlyIncome || 0)
      : Number(
          incomeRecords.find(
            record => record.incomeMonth === selectedMonth
          )?.amount || 0
        );

  // Available balance
  const balance = selectedIncome - totalExpenses;

  // Savings percentage
  const savingsPercentage =
    selectedIncome > 0
      ? (balance / selectedIncome) * 100
      : 0;

  // Category-wise expense calculation
  const categoryData = Object.values(
    selectedExpenses.reduce((result, expense) => {

      const category = expense.category || 'Other';

      if (!result[category]) {
        result[category] = {
          name: category,
          value: 0
        };
      }

      result[category].value += Number(expense.amount || 0);

      return result;

    }, {})
  );

  // Six-month financial trend
  const monthlyTrend = useMemo(() => {

    return Array.from({ length: 6 }, (_, index) => {

      const date = new Date();
      date.setDate(1);
      date.setMonth(date.getMonth() - (5 - index));

      const monthValue = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, '0')}`;

      const monthExpenses = expenses
        .filter(expense =>
          expense.expenseDate?.startsWith(monthValue)
        )
        .reduce(
          (total, expense) =>
            total + Number(expense.amount || 0),
          0
        );

      const monthIncome =
        monthValue === currentMonth
          ? Number(monthlyIncome || 0)
          : Number(
              incomeRecords.find(
                record => record.incomeMonth === monthValue
              )?.amount || 0
            );

      return {
        month: date.toLocaleDateString('en-IN', {
          month: 'short'
        }),
        income: monthIncome,
        expenses: monthExpenses,
        balance: monthIncome - monthExpenses
      };

    });

  }, [expenses, incomeRecords, monthlyIncome, currentMonth]);

  // Download monthly financial report
  const downloadPDF = () => {

    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.setTextColor(37, 99, 235);
    doc.text('Sthira AI', 14, 20);

    doc.setFontSize(11);
    doc.setTextColor(90, 90, 90);
    doc.text('Smart Family Expense Management', 14, 28);

    doc.setFontSize(16);
    doc.setTextColor(30, 41, 59);
    doc.text('Monthly Financial Report', 14, 42);

    doc.setFontSize(11);
    doc.text(`Report Month: ${getMonthLabel(selectedMonth)}`, 14, 51);

    autoTable(doc, {
      startY: 60,
      head: [['Financial Summary', 'Amount']],
      body: [
        ['Monthly Income', formatCurrency(selectedIncome)],
        ['Total Expenses', formatCurrency(totalExpenses)],
        ['Available Balance', formatCurrency(balance)],
        ['Savings Percentage', `${savingsPercentage.toFixed(2)}%`]
      ],
      theme: 'grid',
      headStyles: {
        fillColor: [37, 99, 235]
      }
    });

    const tableStart = doc.lastAutoTable.finalY + 12;

    const expenseRows = selectedExpenses.map(expense => [
      expense.title || 'Untitled',
      expense.category || 'Other',
      expense.expenseDate || '-',
      formatCurrency(expense.amount)
    ]);

    autoTable(doc, {
      startY: tableStart,
      head: [['Expense', 'Category', 'Date', 'Amount']],
      body: expenseRows.length
        ? expenseRows
        : [['No expenses recorded', '-', '-', formatCurrency(0)]],
      theme: 'striped',
      headStyles: {
        fillColor: [37, 99, 235]
      }
    });

    doc.save(`Sthira-AI-Report-${selectedMonth}.pdf`);
  };

  return (

    <div className="reports-dashboard">

      {/* REPORT HEADER */}
      <div className="report-heading">

        <div>
          <h2>Financial Reports</h2>
          <p>Understand your family's spending and savings.</p>
        </div>

        <div className="report-actions">

          <select
            value={selectedMonth}
            onChange={event => setSelectedMonth(event.target.value)}
          >
            {monthOptions.map(month => (
              <option key={month.value} value={month.value}>
                {month.label}
              </option>
            ))}
          </select>

          <button
            onClick={downloadPDF}
            className="download-report-btn"
          >
            Download PDF
          </button>

        </div>

      </div>

      <p className="selected-report-month">
        Showing report for <strong>{getMonthLabel(selectedMonth)}</strong>
      </p>

      {/* FINANCIAL SUMMARY */}
      <div className="report-summary">

        <div className="report-card">
          <span>Monthly Income</span>
          <h2>{formatCurrency(selectedIncome)}</h2>
          <p>Your recorded monthly earnings</p>
        </div>

        <div className="report-card">
          <span>Total Expenses</span>
          <h2>{formatCurrency(totalExpenses)}</h2>
          <p>Your spending for this month</p>
        </div>

        <div className="report-card">
          <span>Available Balance</span>
          <h2 style={{
            color: balance < 0 ? '#DC2626' : '#173B75'
          }}>
            {formatCurrency(balance)}
          </h2>
          <p>Income minus expenses</p>
        </div>

        <div className="report-card">
          <span>Savings Percentage</span>
          <h2 style={{
            color: savingsPercentage < 0 ? '#DC2626' : '#059669'
          }}>
            {savingsPercentage.toFixed(1)}%
          </h2>
          <p>Balance compared with income</p>
        </div>

      </div>

      {/* CHARTS */}
      <div className="report-charts">

        {/* PIE CHART */}
        <div className="report-panel">

          <h3>Category-wise Spending</h3>

          <p className="report-description">
            How your money was spent this month
          </p>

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

                <Tooltip
                  formatter={value => formatCurrency(value)}
                />

                <Legend />

              </PieChart>

            </ResponsiveContainer>

          ) : (

            <div className="no-report-data">
              No expenses recorded for this month.
            </div>

          )}

        </div>

        {/* MONTHLY FINANCIAL TREND */}
        <div className="report-panel">

          <h3>Monthly Financial Trend</h3>

          <p className="report-description">
            Income, expenses and balance over the last six months
          </p>

          <ResponsiveContainer width="100%" height={280}>

            <BarChart data={monthlyTrend}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip
                formatter={value => formatCurrency(value)}
              />

              <Legend />

              <Bar
                dataKey="income"
                name="Income"
                fill="#10B981"
                radius={[5, 5, 0, 0]}
              />

              <Bar
                dataKey="expenses"
                name="Expenses"
                fill="#3B82F6"
                radius={[5, 5, 0, 0]}
              />

              <Bar
                dataKey="balance"
                name="Balance"
                fill="#8B5CF6"
                radius={[5, 5, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* EXPENSE DETAILS */}
      <div className="report-panel expense-breakdown">

        <h3>Expense Details</h3>

        <p className="report-description">
          Individual transactions for {getMonthLabel(selectedMonth)}
        </p>

        {selectedExpenses.length > 0 ? (

          <div className="report-table-wrapper">

            <table className="report-table">

              <thead>
                <tr>
                  <th>Expense</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Amount</th>
                </tr>
              </thead>

              <tbody>

                {selectedExpenses.map(expense => (

                  <tr key={expense.id}>
                    <td>{expense.title}</td>
                    <td>{expense.category}</td>
                    <td>{expense.expenseDate}</td>
                    <td>{formatCurrency(expense.amount)}</td>
                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        ) : (

          <div className="no-report-data">
            No expense transactions available for this month.
          </div>

        )}

      </div>

      {/* FINANCIAL INSIGHT */}
      <div className="report-panel financial-insight">

        <h3>Financial Insight</h3>

        {totalExpenses === 0 ? (

          <p>
            No expenses have been recorded for this month yet.
          </p>

        ) : balance >= 0 ? (

          <p>
            You have spent {formatCurrency(totalExpenses)} and have
            {` ${formatCurrency(balance)} `}remaining from your recorded
            income. Your savings percentage is
            {` ${savingsPercentage.toFixed(1)}%. `}
            Keep tracking your expenses to maintain healthy savings.
          </p>

        ) : (

          <p>
            Your expenses exceed your recorded income by
            {` ${formatCurrency(Math.abs(balance))}. `}
            Review your spending and look for opportunities to save.
          </p>

        )}

      </div>

    </div>

  );
}

export default Reports;
