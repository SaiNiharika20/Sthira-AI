# Sthira AI – Family Finance Management System

Sthira AI is a family finance management application designed to help households track income, manage expenses, set monthly budgets, monitor savings, and make informed financial decisions with AI-powered assistance.

## Features

- **Dashboard:** View monthly income, expenses, and available balance.
- **Income Management:** Add, update, view, and delete income records.
- **Expense Management:** Track household expenses by category.
- **Budget Management:** Set and monitor monthly spending limits.
- **Family Profile:** Maintain family details, earning members, dependents, and savings targets.
- **Financial Reports:** Visualize spending and financial trends using charts and PDF reports.
- **Automated Financial Insights:** View savings calculations, budget usage, and financial projections.
- **Gemini AI Assistant:** Ask questions about your recorded financial information and receive AI-generated guidance.
- **What-If Savings Simulator:** Explore how expense reductions and additional income can affect future savings.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Java, Spring Boot |
| Database | MySQL |
| AI Integration | Google Gemini API |
| Charts | Recharts |
| PDF Reports | jsPDF |

## Project Structure

```text
Sthira-AI/
├── backend/
│   └── src/main/java/sthira_ai/
│       ├── controller/
│       ├── service/
│       ├── repository/
│       └── config/
├── frontend/
│   └── src/
│       ├── components/
│       └── App.jsx
├── .gitignore
└── README.md
```

## Prerequisites

- Java 17 or later
- Node.js and npm
- MySQL 8 or later
- Google Gemini API key for the AI Assistant

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/SaiNiharika20/Sthira-AI.git
cd Sthira-AI
```

### 2. Configure the MySQL database

Create a database:

```sql
CREATE DATABASE sthira_ai;
```

Configure your database credentials using environment variables. Never commit passwords or API keys.

### 3. Configure backend environment variables

Set these variables in your terminal before starting Spring Boot:

```powershell
$env:DB_USERNAME="your_mysql_username"
$env:DB_PASSWORD="your_mysql_password"
$env:GEMINI_API_KEY="your_gemini_api_key"
```

### 4. Start the backend

```powershell
cd backend
.\gradlew bootRun
```

Backend URL: `http://localhost:8080`

### 5. Start the frontend

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## Main API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Backend health check |
| GET/POST | `/api/expenses` | Expense management |
| GET/POST | `/api/income` | Income management |
| GET/POST | `/api/budget` | Budget management |
| GET/POST | `/api/family-profile` | Family profile |
| GET | `/api/ai/insights` | Financial insights |
| POST | `/api/ai/chat` | Gemini AI Assistant |
| POST | `/api/savings/simulate` | Savings simulation |

## Security

- Database credentials are configured through environment variables.
- Gemini API keys are kept on the backend.
- Secret files and generated build folders are excluded using `.gitignore`.
- The AI Assistant provides guidance and does not directly modify financial records.

## Project Objective

The objective of Sthira AI is to make family financial management easier through organized expense tracking, budgeting, savings analysis, and AI-assisted financial guidance.

## Author

**PSBB Sai Niharika**

GitHub: [SaiNiharika20](https://github.com/SaiNiharika20)

LinkedIn: [Profile](https://linkedin.com/in/psbb-sai-niharika-a46ab8359/)