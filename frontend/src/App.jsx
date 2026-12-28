
import { useEffect, useState } from 'react'
import './App.css'
import Reports from './components/Reports'
import AiInsights from './components/AiInsights'
import AiChatbot from './components/AiChatbot'
import SavingsSimulator from './components/SavingsSimulator'

function App() {
  const API_URL = 'http://localhost:8080/api/expenses'
  const INCOME_API = 'http://localhost:8080/api/income'
  const BUDGET_API = 'http://localhost:8080/api/budget'
  const FAMILY_API = 'http://localhost:8080/api/family-profile'

  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(false)

  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [expenseDate, setExpenseDate] = useState(
    new Date().toLocaleDateString('en-CA')
  )

  const [editingId, setEditingId] = useState(null)

  // Income states
  const [monthlyIncome, setMonthlyIncome] = useState('')
  const [savedIncome, setSavedIncome] = useState(0)
  const [incomeLoading, setIncomeLoading] = useState(false)
  const [incomeRecords, setIncomeRecords] = useState([])
  const [editingIncomeMonth, setEditingIncomeMonth] = useState(null)

  // Budget states
  const [monthlyBudget, setMonthlyBudget] = useState('')
  const [savedBudget, setSavedBudget] = useState(0)
  const [budgetLoading, setBudgetLoading] = useState(false)
  const [budgetExists, setBudgetExists] = useState(false)

  // Family Profile states
  const [familyProfile, setFamilyProfile] = useState(null)
  const [familyLoading, setFamilyLoading] = useState(false)

  const [familyName, setFamilyName] = useState('')
  const [totalMembers, setTotalMembers] = useState('')
  const [earningMembers, setEarningMembers] = useState('')
  const [dependents, setDependents] = useState('')
  const [familyMonthlyIncome, setFamilyMonthlyIncome] = useState('')
  const [monthlySavingsTarget, setMonthlySavingsTarget] = useState('')

  const [activeSection, setActiveSection] = useState('dashboard')

  const currentMonth = new Date().toLocaleDateString('en-CA').slice(0, 7)

  // Navigation
  const navigateTo = (section) => {
    setActiveSection(section)

    const element = document.getElementById(section)

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  // Currency formatting
  const formatCurrency = (value) =>
    Number(value || 0).toLocaleString('en-IN', {
      maximumFractionDigits: 2
    })

  // Fetch expenses
  const fetchExpenses = async () => {
    try {
      setLoading(true)

      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Failed to fetch expenses')
      }

      const data = await response.json()
      setExpenses(data)

    } catch (error) {
      console.error('Fetch error:', error)
      alert('Unable to load expenses. Please check your backend.')
    } finally {
      setLoading(false)
    }
  }

  // Fetch current month's income
  const fetchIncome = async () => {
    try {
      const response = await fetch(`${INCOME_API}/${currentMonth}`)

      if (response.ok) {
        const data = await response.json()
        setSavedIncome(Number(data.amount))
        setMonthlyIncome(String(data.amount))

      } else if (response.status === 404) {
        setSavedIncome(0)
        setMonthlyIncome('')

      } else {
        throw new Error('Failed to fetch income')
      }

    } catch (error) {
      console.error('Income fetch error:', error)
    }
  }

  // Fetch income history
  const fetchIncomeRecords = async () => {
    try {
      const response = await fetch(INCOME_API)

      if (!response.ok) {
        throw new Error('Unable to fetch income history')
      }

      const data = await response.json()
      setIncomeRecords(data)

    } catch (error) {
      console.error('Income history error:', error)
    }
  }

  // Fetch current month's budget
  const fetchBudget = async () => {
    try {
      const response = await fetch(`${BUDGET_API}/${currentMonth}`)

      if (response.ok) {
        const data = await response.json()

        setSavedBudget(Number(data.amount))
        setMonthlyBudget(String(data.amount))
        setBudgetExists(true)

      } else if (response.status === 404) {
        setSavedBudget(0)
        setMonthlyBudget('')
        setBudgetExists(false)

      } else {
        throw new Error('Failed to fetch budget')
      }

    } catch (error) {
      console.error('Budget fetch error:', error)
    }
  }

  // Fetch family profile
  const fetchFamilyProfile = async () => {
    try {
      setFamilyLoading(true)

      const response = await fetch(FAMILY_API)

      if (!response.ok) {
        throw new Error('Failed to fetch family profile')
      }

      const data = await response.json()

      if (data.length > 0) {
        const profile = data[0]

        setFamilyProfile(profile)
        setFamilyName(profile.familyName || '')
        setTotalMembers(String(profile.totalMembers ?? ''))
        setEarningMembers(String(profile.earningMembers ?? ''))
        setDependents(String(profile.dependents ?? ''))
        setFamilyMonthlyIncome(String(profile.monthlyIncome ?? ''))
        setMonthlySavingsTarget(String(profile.monthlySavingsTarget ?? ''))

      } else {
        setFamilyProfile(null)
        setFamilyName('')
        setTotalMembers('')
        setEarningMembers('')
        setDependents('')
        setFamilyMonthlyIncome('')
        setMonthlySavingsTarget('')
      }

    } catch (error) {
      console.error('Family profile fetch error:', error)
    } finally {
      setFamilyLoading(false)
    }
  }

  // Save or update family profile
  const saveFamilyProfile = async (e) => {
    e.preventDefault()

    if (
      !familyName.trim() ||
      totalMembers === '' ||
      earningMembers === '' ||
      dependents === '' ||
      familyMonthlyIncome === '' ||
      monthlySavingsTarget === ''
    ) {
      alert('Please fill in all family profile details.')
      return
    }

    const total = Number(totalMembers)
    const earning = Number(earningMembers)
    const dependent = Number(dependents)

    if (
      total <= 0 ||
      earning < 0 ||
      dependent < 0 ||
      earning > total ||
      dependent > total ||
      earning + dependent > total ||
      Number(familyMonthlyIncome) < 0 ||
      Number(monthlySavingsTarget) < 0
    ) {
      alert('Please enter valid family details and member counts.')
      return
    }

    const profileData = {
      ...(familyProfile?.id ? { id: familyProfile.id } : {}),
      familyName: familyName.trim(),
      totalMembers: total,
      earningMembers: earning,
      dependents: dependent,
      monthlyIncome: Number(familyMonthlyIncome),
      monthlySavingsTarget: Number(monthlySavingsTarget)
    }

    try {
      setFamilyLoading(true)

      const response = await fetch(FAMILY_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(profileData)
      })

      if (!response.ok) {
        throw new Error('Unable to save family profile')
      }

      const data = await response.json()

      setFamilyProfile(data)
      alert(
        familyProfile
          ? 'Family profile updated successfully!'
          : 'Family profile saved successfully!'
      )

      await fetchFamilyProfile()

    } catch (error) {
      console.error('Family profile save error:', error)
      alert('Unable to save family profile. Please check your backend.')
    } finally {
      setFamilyLoading(false)
    }
  }

  // Delete family profile
  const deleteFamilyProfile = async () => {
    if (!familyProfile?.id) return

    const confirmDelete = window.confirm(
      'Are you sure you want to delete your family profile?'
    )

    if (!confirmDelete) return

    try {
      setFamilyLoading(true)

      const response = await fetch(
        `${FAMILY_API}/${familyProfile.id}`,
        {
          method: 'DELETE'
        }
      )

      if (!response.ok) {
        throw new Error('Unable to delete family profile')
      }

      setFamilyProfile(null)
      setFamilyName('')
      setTotalMembers('')
      setEarningMembers('')
      setDependents('')
      setFamilyMonthlyIncome('')
      setMonthlySavingsTarget('')

      alert('Family profile deleted successfully!')

    } catch (error) {
      console.error('Family profile delete error:', error)
      alert('Unable to delete family profile.')
    } finally {
      setFamilyLoading(false)
    }
  }

  // Initial data loading
  useEffect(() => {
    fetchExpenses()
    fetchIncome()
    fetchIncomeRecords()
    fetchBudget()
    fetchFamilyProfile()
  }, [])

  // Reset expense form
  const resetForm = () => {
    setTitle('')
    setAmount('')
    setCategory('Food')
    setExpenseDate(new Date().toLocaleDateString('en-CA'))
    setEditingId(null)
  }

  // Add or update expense
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert('Please enter valid expense details.')
      return
    }

    const expenseData = {
      title: title.trim(),
      amount: Number(amount),
      category,
      expenseDate
    }

    try {
      const isEditing = editingId !== null

      const response = await fetch(
        isEditing ? `${API_URL}/${editingId}` : API_URL,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(expenseData)
        }
      )

      if (!response.ok) {
        throw new Error('Unable to save expense')
      }

      alert(
        isEditing
          ? 'Expense updated successfully!'
          : 'Expense added successfully!'
      )

      resetForm()
      await fetchExpenses()

    } catch (error) {
      console.error('Expense save error:', error)
      alert('Unable to save expense.')
    }
  }

  // Edit expense
  const editExpense = (expense) => {
    setEditingId(expense.id)
    setTitle(expense.title)
    setAmount(String(expense.amount))
    setCategory(expense.category)
    setExpenseDate(expense.expenseDate)

    navigateTo('expense-form')
  }

  // Delete expense
  const deleteExpense = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this expense?'
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Failed to delete expense')
      }

      if (editingId === id) {
        resetForm()
      }

      await fetchExpenses()
      alert('Expense deleted successfully!')

    } catch (error) {
      console.error('Delete error:', error)
      alert('Unable to delete expense.')
    }
  }

  // Save or update monthly budget
  const saveBudget = async (e) => {
    e.preventDefault()

    if (!monthlyBudget || Number(monthlyBudget) <= 0) {
      alert('Please enter a valid monthly budget.')
      return
    }

    try {
      setBudgetLoading(true)

      const response = await fetch(BUDGET_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          budgetMonth: currentMonth,
          amount: Number(monthlyBudget)
        })
      })

      if (!response.ok) {
        throw new Error('Unable to save budget')
      }

      const data = await response.json()

      setSavedBudget(Number(data.amount))
      setMonthlyBudget(String(data.amount))
      setBudgetExists(true)

      alert('Monthly budget saved successfully!')

    } catch (error) {
      console.error('Budget save error:', error)
      alert('Unable to save monthly budget.')
    } finally {
      setBudgetLoading(false)
    }
  }

  // Delete monthly budget
  const deleteBudget = async () => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete the budget for ${currentMonth}?`
    )

    if (!confirmDelete) return

    try {
      setBudgetLoading(true)

      const response = await fetch(`${BUDGET_API}/${currentMonth}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Unable to delete budget')
      }

      setSavedBudget(0)
      setMonthlyBudget('')
      setBudgetExists(false)

      alert('Monthly budget deleted successfully!')

    } catch (error) {
      console.error('Budget delete error:', error)
      alert('Unable to delete monthly budget.')
    } finally {
      setBudgetLoading(false)
    }
  }

  // Edit previous monthly income
  const editIncome = (record) => {
    setEditingIncomeMonth(record.incomeMonth)
    setMonthlyIncome(String(record.amount))

    navigateTo('income')
  }

  // Cancel income editing
  const cancelIncomeEditing = () => {
    setEditingIncomeMonth(null)

    const currentRecord = incomeRecords.find(
      (record) => record.incomeMonth === currentMonth
    )

    if (currentRecord) {
      setMonthlyIncome(String(currentRecord.amount))
    } else {
      setMonthlyIncome('')
    }
  }

  // Delete monthly income
  const deleteIncome = async (month) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete income for ${month}?`
    )

    if (!confirmDelete) return

    try {
      setIncomeLoading(true)

      const response = await fetch(`${INCOME_API}/${month}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Failed to delete income')
      }

      if (editingIncomeMonth === month) {
        setEditingIncomeMonth(null)
      }

      await fetchIncomeRecords()
      await fetchIncome()

      alert(`Income for ${month} deleted successfully!`)

    } catch (error) {
      console.error('Income delete error:', error)
      alert('Unable to delete income.')
    } finally {
      setIncomeLoading(false)
    }
  }

  // Save or update monthly income
  const saveIncome = async (e) => {
    e.preventDefault()

    if (!monthlyIncome || Number(monthlyIncome) <= 0) {
      alert('Please enter a valid monthly income.')
      return
    }

    const targetMonth = editingIncomeMonth || currentMonth

    try {
      setIncomeLoading(true)

      const response = await fetch(INCOME_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          incomeMonth: targetMonth,
          amount: Number(monthlyIncome)
        })
      })

      if (!response.ok) {
        throw new Error('Unable to save income')
      }

      const data = await response.json()

      if (targetMonth === currentMonth) {
        setSavedIncome(Number(data.amount))
      }

      setEditingIncomeMonth(null)

      await fetchIncomeRecords()
      await fetchIncome()

      alert(
        targetMonth === currentMonth
          ? 'Monthly income saved successfully!'
          : `Income for ${targetMonth} updated successfully!`
      )

    } catch (error) {
      console.error('Income save error:', error)
      alert('Unable to save monthly income.')
    } finally {
      setIncomeLoading(false)
    }
  }

  // Current month's expenses
  const monthlyExpenses = expenses.filter((expense) =>
    expense.expenseDate?.startsWith(currentMonth)
  )

  // Current month's total expenses
  const totalExpenses = monthlyExpenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  )

  // Available balance
  const availableBalance = savedIncome - totalExpenses

  // Budget calculations
  const budgetRemaining = savedBudget - totalExpenses

  const budgetPercentage = savedBudget > 0
    ? (totalExpenses / savedBudget) * 100
    : 0

  const budgetProgress = Math.min(budgetPercentage, 100)

  // Sorted income history
  const sortedIncomeRecords = [...incomeRecords].sort((a, b) =>
    b.incomeMonth.localeCompare(a.incomeMonth)
  )

  return (
    <div className="app-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="sidebar-brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>Sthira AI</h2>
            <p>Smart Finance</p>
          </div>
        </div>

        <p className="sidebar-heading">MAIN MENU</p>

        <nav className="sidebar-nav">

          <button
            className={activeSection === 'dashboard' ? 'nav-item active' : 'nav-item'}
            onClick={() => navigateTo('dashboard')}
          >
            <span>▦</span> Dashboard
          </button>

          <button
            className={activeSection === 'family-profile' ? 'nav-item active' : 'nav-item'}
            onClick={() => navigateTo('family-profile')}
          >
            <span>👨‍👩‍👧</span> Family Profile
          </button>

          <button
            className={activeSection === 'income' ? 'nav-item active' : 'nav-item'}
            onClick={() => navigateTo('income')}
          >
            <span>₹</span> Income
          </button>

          <button
            className={activeSection === 'expense-form' ? 'nav-item active' : 'nav-item'}
            onClick={() => navigateTo('expense-form')}
          >
            <span>➕</span> Add Expense
          </button>

          <button
            className={activeSection === 'expenses' ? 'nav-item active' : 'nav-item'}
            onClick={() => navigateTo('expenses')}
          >
            <span>↗</span> Expenses
          </button>

          <button
            className={activeSection === 'budget' ? 'nav-item active' : 'nav-item'}
            onClick={() => navigateTo('budget')}
          >
            <span>🎯</span> Budget
          </button>

          <button
            className={activeSection === 'reports' ? 'nav-item active' : 'nav-item'}
            onClick={() => navigateTo('reports')}
          >
            <span>▤</span> Reports
          </button>

          <button
            className={activeSection === 'ai-insights' ? 'nav-item active' : 'nav-item'}
            onClick={() => navigateTo('ai-insights')}
          >
            <span>✦</span> AI Insights
          </button>

          <button
            className={activeSection === 'ai-chatbot' ? 'nav-item active' : 'nav-item'}
            onClick={() => navigateTo('ai-chatbot')}
          >
            <span>🤖</span> AI Assistant
          </button>

          {/* SAVINGS SIMULATOR NAVIGATION */}
          <button
            className={activeSection === 'savings-simulator' ? 'nav-item active' : 'nav-item'}
            onClick={() => navigateTo('savings-simulator')}
          >
            <span>📈</span> Savings Simulator
          </button>

        </nav>

        <div className="sidebar-bottom">
          <p>YOUR FINANCES,</p>
          <p>YOUR CONTROL.</p>
          <span>Manage money wisely.</span>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="top-header">
          <div>
            <h1>Sthira AI</h1>
            <p>Smart Family Expense Management</p>
          </div>

          <div className="header-month">
            📅 {currentMonth}
          </div>
        </header>

        <div className="content-container">

          {/* DASHBOARD */}
          <section id="dashboard" className="page-section">

            <div className="welcome-section">
              <h2>Welcome! 👋</h2>
              <p>Let's manage your family finances wisely.</p>
            </div>

            <section className="dashboard">

              <div className="dashboard-card">
                <h3>💰 Monthly Income</h3>
                <h2>₹{formatCurrency(savedIncome)}</h2>
                <p>Your monthly earnings</p>
              </div>

              <div className="dashboard-card">
                <h3>💳 Total Expenses</h3>
                <h2>₹{formatCurrency(totalExpenses)}</h2>
                <p>Your monthly spending</p>
              </div>

              <div className="dashboard-card">
                <h3>🏦 Available Balance</h3>
                <h2 style={{
                  color: availableBalance < 0 ? '#dc2626' : '#173B75'
                }}>
                  ₹{formatCurrency(availableBalance)}
                </h2>
                <p>Remaining money this month</p>
              </div>

            </section>
          </section>

          {/* FAMILY PROFILE */}
          <section id="family-profile" className="form-section page-section">

            <h2>👨‍👩‍👧 Family Profile</h2>

            <p>
              Set up your family details to understand your household's
              financial situation.
            </p>

            {familyLoading && !familyProfile ? (
              <p>Loading family profile...</p>
            ) : (
              <form onSubmit={saveFamilyProfile}>

                <div className="form-group">
                  <label>Family Name</label>
                  <input
                    type="text"
                    placeholder="Example: My Family"
                    value={familyName}
                    onChange={(e) => setFamilyName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Total Family Members</label>
                  <input
                    type="number"
                    placeholder="Enter total members"
                    value={totalMembers}
                    onChange={(e) => setTotalMembers(e.target.value)}
                    min="1"
                    step="1"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Earning Members</label>
                  <input
                    type="number"
                    placeholder="Enter earning members"
                    value={earningMembers}
                    onChange={(e) => setEarningMembers(e.target.value)}
                    min="0"
                    step="1"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Dependents</label>
                  <input
                    type="number"
                    placeholder="Enter number of dependents"
                    value={dependents}
                    onChange={(e) => setDependents(e.target.value)}
                    min="0"
                    step="1"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Monthly Family Income (₹)</label>
                  <input
                    type="number"
                    placeholder="Enter total family income"
                    value={familyMonthlyIncome}
                    onChange={(e) => setFamilyMonthlyIncome(e.target.value)}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Monthly Savings Target (₹)</label>
                  <input
                    type="number"
                    placeholder="Enter your savings target"
                    value={monthlySavingsTarget}
                    onChange={(e) => setMonthlySavingsTarget(e.target.value)}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="add-button"
                  disabled={familyLoading}
                >
                  {familyLoading
                    ? 'Saving...'
                    : familyProfile
                      ? 'Update Family Profile'
                      : 'Save Family Profile'}
                </button>

                {familyProfile && (
                  <button
                    type="button"
                    className="delete-button"
                    onClick={deleteFamilyProfile}
                    disabled={familyLoading}
                  >
                    Delete Family Profile
                  </button>
                )}

              </form>
            )}

            {/* SAVED FAMILY PROFILE */}
            {familyProfile && (
              <div className="income-history">
                <h3>📋 Saved Family Details</h3>

                <div className="dashboard">

                  <div className="dashboard-card">
                    <h3>👨‍👩‍👧 Family Name</h3>
                    <h2>{familyProfile.familyName}</h2>
                    <p>Your registered family</p>
                  </div>

                  <div className="dashboard-card">
                    <h3>👥 Total Members</h3>
                    <h2>{familyProfile.totalMembers}</h2>
                    <p>Family members</p>
                  </div>

                  <div className="dashboard-card">
                    <h3>💼 Earning Members</h3>
                    <h2>{familyProfile.earningMembers}</h2>
                    <p>Income contributors</p>
                  </div>

                  <div className="dashboard-card">
                    <h3>🤝 Dependents</h3>
                    <h2>{familyProfile.dependents}</h2>
                    <p>Dependent members</p>
                  </div>

                  <div className="dashboard-card">
                    <h3>💰 Family Income</h3>
                    <h2>₹{formatCurrency(familyProfile.monthlyIncome)}</h2>
                    <p>Monthly household income</p>
                  </div>

                  <div className="dashboard-card">
                    <h3>🎯 Savings Target</h3>
                    <h2>₹{formatCurrency(familyProfile.monthlySavingsTarget)}</h2>
                    <p>Monthly savings goal</p>
                  </div>

                </div>
              </div>
            )}

          </section>

          {/* INCOME */}
          <section id="income" className="form-section page-section">

            <h2>💰 Set Monthly Income</h2>

            <form onSubmit={saveIncome}>

              <div className="form-group">
                <label>
                  {editingIncomeMonth
                    ? `Update Income for ${editingIncomeMonth} (₹)`
                    : 'Monthly Income (₹)'}
                </label>

                <input
                  type="number"
                  placeholder="Enter your monthly family income"
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(e.target.value)}
                  min="0.01"
                  step="0.01"
                  required
                />
              </div>

              <p>
                Income Month: <strong>{editingIncomeMonth || currentMonth}</strong>
              </p>

              <button
                type="submit"
                className="add-button"
                disabled={incomeLoading}
              >
                {incomeLoading
                  ? 'Saving...'
                  : editingIncomeMonth
                    ? 'Update Monthly Income'
                    : 'Save Monthly Income'}
              </button>

              {editingIncomeMonth && (
                <button
                  type="button"
                  className="delete-button"
                  onClick={cancelIncomeEditing}
                >
                  Cancel Editing
                </button>
              )}

            </form>

            <div className="income-history">
              <h3>📅 Monthly Income History</h3>

              {sortedIncomeRecords.length === 0 ? (
                <p>No income records available yet.</p>
              ) : (
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Month</th>
                        <th>Income Amount</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {sortedIncomeRecords.map((record) => (
                        <tr key={record.id}>
                          <td>{record.incomeMonth}</td>
                          <td>₹{formatCurrency(record.amount)}</td>
                          <td>
                            <button
                              type="button"
                              className="edit-button"
                              onClick={() => editIncome(record)}
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              className="delete-button"
                              onClick={() => deleteIncome(record.incomeMonth)}
                              disabled={incomeLoading}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </section>

          {/* ADD EXPENSE */}
          <section id="expense-form" className="form-section page-section">

            <h2>
              {editingId !== null ? '✏️ Update Expense' : '➕ Add New Expense'}
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Expense Title</label>
                <input
                  type="text"
                  placeholder="Example: Electricity Bill"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Amount (₹)</label>
                <input
                  type="number"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min="0.01"
                  step="0.01"
                  required
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Food">Food</option>
                  <option value="Utilities">Utilities</option>
                  <option value="Transport">Transport</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Education">Education</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Expense Date</label>
                <input
                  type="date"
                  value={expenseDate}
                  onChange={(e) => setExpenseDate(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="add-button">
                {editingId !== null ? 'Update Expense' : 'Add Expense'}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="delete-button"
                >
                  Cancel Editing
                </button>
              )}

            </form>
          </section>

          {/* EXPENSE LIST */}
          <section id="expenses" className="expenses-section page-section">

            <h2>📋 Recent Expenses</h2>

            {loading ? (
              <p>Loading expenses...</p>
            ) : expenses.length === 0 ? (
              <p>No expenses added yet.</p>
            ) : (
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Expense</th>
                      <th>Amount</th>
                      <th>Category</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {expenses.map((expense) => (
                      <tr key={expense.id}>
                        <td>{expense.title}</td>
                        <td>₹{formatCurrency(expense.amount)}</td>
                        <td>{expense.category}</td>
                        <td>{expense.expenseDate}</td>
                        <td>
                          <button
                            type="button"
                            className="edit-button"
                            onClick={() => editExpense(expense)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="delete-button"
                            onClick={() => deleteExpense(expense.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </section>

          {/* BUDGET MANAGEMENT */}
          <section id="budget" className="form-section page-section">

            <h2>🎯 Monthly Budget Management</h2>

            <p>Plan your family's monthly spending and stay within your limits.</p>

            <form onSubmit={saveBudget}>

              <div className="form-group">
                <label>Monthly Spending Budget (₹)</label>
                <input
                  type="number"
                  placeholder="Example: 30000"
                  value={monthlyBudget}
                  onChange={(e) => setMonthlyBudget(e.target.value)}
                  min="0.01"
                  step="0.01"
                  required
                />
              </div>

              <p>
                Budget Month: <strong>{currentMonth}</strong>
              </p>

              <button
                type="submit"
                className="add-button"
                disabled={budgetLoading}
              >
                {budgetLoading
                  ? 'Saving...'
                  : budgetExists
                    ? 'Update Monthly Budget'
                    : 'Save Monthly Budget'}
              </button>

              {budgetExists && (
                <button
                  type="button"
                  className="delete-button"
                  onClick={deleteBudget}
                  disabled={budgetLoading}
                >
                  Delete Budget
                </button>
              )}

            </form>

            <div className="budget-summary">
              <div className="dashboard">

                <div className="dashboard-card">
                  <h3>🎯 Total Budget</h3>
                  <h2>₹{formatCurrency(savedBudget)}</h2>
                  <p>Your monthly spending limit</p>
                </div>

                <div className="dashboard-card">
                  <h3>💳 Amount Spent</h3>
                  <h2>₹{formatCurrency(totalExpenses)}</h2>
                  <p>Your expenses this month</p>
                </div>

                <div className="dashboard-card">
                  <h3>💰 Remaining Budget</h3>
                  <h2 style={{
                    color: budgetRemaining < 0 ? '#dc2626' : '#15803d'
                  }}>
                    ₹{formatCurrency(budgetRemaining)}
                  </h2>
                  <p>
                    {budgetRemaining < 0
                      ? 'You exceeded your budget'
                      : 'Money remaining to spend'}
                  </p>
                </div>

              </div>

              <div className="budget-progress-section">
                <h3>📊 Budget Usage</h3>

                {savedBudget > 0 ? (
                  <>
                    <div className="budget-progress-info">
                      <span>{budgetPercentage.toFixed(1)}% Used</span>
                      <span>
                        ₹{formatCurrency(totalExpenses)} / ₹{formatCurrency(savedBudget)}
                      </span>
                    </div>

                    <div className="budget-progress-track">
                      <div
                        className="budget-progress-fill"
                        style={{
                          width: `${budgetProgress}%`,
                          backgroundColor:
                            budgetPercentage >= 100
                              ? '#dc2626'
                              : budgetPercentage >= 80
                                ? '#f59e0b'
                                : '#16a34a'
                        }}
                      />
                    </div>

                    {budgetPercentage >= 100 ? (
                      <p className="budget-alert danger">
                        ⚠️ You have exceeded your monthly budget!
                      </p>
                    ) : budgetPercentage >= 80 ? (
                      <p className="budget-alert warning">
                        ⚠️ You have used 80% or more of your monthly budget.
                      </p>
                    ) : (
                      <p className="budget-alert success">
                        ✅ Your spending is within the planned budget.
                      </p>
                    )}
                  </>
                ) : (
                  <p>Please set a monthly budget to track your spending.</p>
                )}
              </div>
            </div>

          </section>

          {/* FINANCIAL REPORTS */}
          <section id="reports" className="form-section page-section">
            <h2>📊 Financial Reports</h2>
            <p>Understand your family's spending patterns.</p>

            <Reports
              expenses={expenses}
              monthlyIncome={savedIncome}
              currentMonth={currentMonth}
              incomeRecords={incomeRecords}
            />
          </section>

          {/* AI FINANCIAL INSIGHTS */}
          <section id="ai-insights" className="form-section page-section">
            <AiInsights />
          </section>

          {/* AI CHATBOT */}
          <section id="ai-chatbot" className="form-section page-section">
            <AiChatbot />
          </section>

          {/* SAVINGS SIMULATOR */}
          <section
            id="savings-simulator"
            className="form-section page-section"
          >
            <SavingsSimulator />
          </section>

          {/* FOOTER */}
          <footer className="footer">
            <p>© 2026 Sthira AI | Smart Family Finance Management</p>
          </footer>

        </div>
      </main>
    </div>
  )
}

export default App
