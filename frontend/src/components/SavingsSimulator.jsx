
import { useState } from 'react';
import './SavingsSimulator.css';

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount || 0);

function SavingsSimulator() {
  const [expenseReduction, setExpenseReduction] = useState(2000);
  const [additionalIncome, setAdditionalIncome] = useState(0);
  const [extraMonthlySavings, setExtraMonthlySavings] = useState(0);

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSimulation = async () => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch(
        'http://localhost:8080/api/savings/simulate',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            expenseReduction: Number(expenseReduction),
            additionalIncome: Number(additionalIncome),
            extraMonthlySavings: Number(extraMonthlySavings)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to run simulation.');
      }

      setResult(data);
    } catch (err) {
      setError(err.message || 'Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setExpenseReduction(2000);
    setAdditionalIncome(0);
    setExtraMonthlySavings(0);
    setResult(null);
    setError('');
  };

  return (
    <div className="savings-simulator">

      <div className="simulator-heading">
        <div>
          <span className="simulator-tag">SMART FINANCIAL PLANNING</span>
          <h2>What-If Savings Simulator</h2>
          <p>
            Explore how small financial changes can improve
            your family's future savings.
          </p>
        </div>
        <div className="simulator-icon">📈</div>
      </div>

      <div className="simulator-input-card">
        <h3>Adjust Your Financial Goals</h3>
        <p className="simulator-description">
          Your current income and expenses are automatically
          retrieved from your saved financial records.
        </p>

        <div className="simulator-field">
          <label>Reduce Monthly Expenses (₹)</label>
          <input
            type="number"
            min="0"
            max="1000000000"
            value={expenseReduction}
            onChange={(e) =>
              setExpenseReduction(e.target.value)
            }
          />
          <small>How much can your family reduce spending?</small>
        </div>

        <div className="simulator-field">
          <label>Additional Monthly Income (₹)</label>
          <input
            type="number"
            min="0"
            max="1000000000"
            value={additionalIncome}
            onChange={(e) =>
              setAdditionalIncome(e.target.value)
            }
          />
          <small>Expected additional monthly earnings.</small>
        </div>

        <div className="simulator-field">
          <label>Extra Monthly Savings Contribution (₹)</label>
          <input
            type="number"
            min="0"
            max="1000000000"
            value={extraMonthlySavings}
            onChange={(e) =>
              setExtraMonthlySavings(e.target.value)
            }
          />
          <small>
            An additional amount you plan to transfer into savings
            each month.
          </small>
        </div>

        <div className="simulator-actions">
          <button
            className="simulate-btn"
            onClick={handleSimulation}
            disabled={loading}
          >
            {loading ? 'Calculating...' : 'Calculate My Savings'}
          </button>

          <button
            className="reset-simulator-btn"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>

        {error && (
          <div className="simulator-error">
            {error}
          </div>
        )}
      </div>

      {result && (
        <div className="simulator-results">

          <h3>Your Simulation Results</h3>

          <div className="simulator-result-grid">

            <div className="simulator-result-card">
              <span>Current Monthly Savings</span>
              <h2>{formatINR(result.currentMonthlySavings)}</h2>
            </div>

            <div className="simulator-result-card highlight">
              <span>New Monthly Savings</span>
              <h2>{formatINR(result.simulatedMonthlySavings)}</h2>
            </div>

            <div className="simulator-result-card">
              <span>Additional Monthly Savings</span>
              <h2>{formatINR(result.additionalMonthlySavings)}</h2>
            </div>

          </div>

          <div className="simulator-comparison">
            <h3>Monthly Financial Comparison</h3>

            <div className="comparison-row">
              <span>Monthly Income</span>
              <strong>{formatINR(result.currentMonthlyIncome)}</strong>
              <strong>{formatINR(result.simulatedMonthlyIncome)}</strong>
            </div>

            <div className="comparison-labels">
              <span>Current</span>
              <span>Simulated</span>
            </div>

            <div className="comparison-row">
              <span>Monthly Expenses</span>
              <strong>{formatINR(result.currentMonthlyExpenses)}</strong>
              <strong>{formatINR(result.simulatedMonthlyExpenses)}</strong>
            </div>
          </div>

          <div className="projection-section">
            <h3>Future Savings Projection</h3>

            <div className="projection-grid">
              <div className="projection-card">
                <span>3 Months</span>
                <h2>
                  {formatINR(result.savingsProjections.threeMonths)}
                </h2>
              </div>

              <div className="projection-card">
                <span>6 Months</span>
                <h2>
                  {formatINR(result.savingsProjections.sixMonths)}
                </h2>
              </div>

              <div className="projection-card">
                <span>12 Months</span>
                <h2>
                  {formatINR(result.savingsProjections.twelveMonths)}
                </h2>
              </div>
            </div>
          </div>

          <p className="simulator-disclaimer">
            These are estimates based on your current month's
            recorded financial data and the scenario values entered.
            Actual savings may vary. This simulation does not
            account for unexpected expenses, taxes or inflation.
          </p>

        </div>
      )}

    </div>
  );
}

export default SavingsSimulator;
