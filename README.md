# Sthira AI – Smart Family Finance Management

Sthira AI is an intelligent family finance management application designed to help households track income, manage expenses, plan monthly budgets, analyze spending patterns, and make better financial decisions with AI-powered assistance.

The application combines a modern React frontend, Java Spring Boot backend, MySQL database, and Google Gemini API to provide a centralized financial management experience.

## 🚀 Key Features

### 1. Dashboard
- Overview of monthly family income.
- Total monthly expenses.
- Available balance.
- Quick access to financial management modules.

### 2. Family Profile Management
- Create and manage family profiles.
- Record total family members.
- Track earning members and dependents.
- Set monthly family income and savings targets.

### 3. Income Management
- Add monthly income records.
- Update and delete income entries.
- View monthly income history.

### 4. Expense Management
- Add, edit, and delete expenses.
- Categorize expenses.
- Track expense dates and amounts.
- View recorded expenses.

### 5. Monthly Budget Management
- Set monthly spending limits.
- Monitor budget utilization.
- Calculate remaining budget.
- Receive spending alerts.

### 6. Financial Reports
- Visualize income and expenses.
- Analyze category-wise spending.
- View financial trends using charts.
- Generate downloadable PDF reports.

### 7. Automated Financial Insights
- Calculate monthly savings.
- Analyze budget utilization.
- View savings projections.
- Identify spending patterns.
- Display financial health indicators.

### 8. Gemini AI Financial Assistant
- Interact with an AI-powered financial assistant.
- Ask questions about recorded family finances.
- Receive personalized budgeting and savings suggestions.
- Get responses based on available financial records.

### 9. What-If Savings Simulator
- Simulate monthly expense reductions.
- Estimate the impact of additional income.
- Include extra monthly savings contributions.
- Compare current and simulated savings.
- View 3-month, 6-month, and 12-month projections.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Build Tool | Vite |
| Backend | Java, Spring Boot |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| AI Integration | Google Gemini API |
| Charts | Recharts |
| PDF Reports | jsPDF, html2canvas |
| API Testing | Postman / PowerShell |
| Version Control | Git, GitHub |

## 🏗️ Application Architecture

```text
                 STHIRA AI
                     |
          React.js Frontend
                     |
              REST APIs
                     |
          Spring Boot Backend
                     |
          ---------------------
          |                   |
       MySQL Database     Gemini API
          |                   |
    Financial Records    AI Responses
```

## 📂 Project Structure

```text
Sthira-AI/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── sthira_ai/
│   │       │       ├── controller/
│   │       │       ├── service/
│   │       │       ├── repository/
│   │       │       ├── dto/
│   │       │       └── config/
│   │       └── resources/
│   │           └── application.properties
│   ├── build.gradle
│   └── gradlew
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Install the following:

- Java JDK 17
- Node.js and npm
- MySQL 8.0+
- Git
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/sthira-ai.git
cd sthira-ai
```

### 2. Configure MySQL

Create the database:

```sql
CREATE DATABASE sthira_ai;
```

Configure the database credentials using environment variables.

### 3. Configure Backend

Set these environment variables before starting the backend:

```text
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
GEMINI_API_KEY=your_gemini_api_key
```

Navigate to the backend directory:

```bash
cd backend
```

Run the Spring Boot application:

```bash
./gradlew bootRun
```

On Windows PowerShell:

```powershell
.\gradlew bootRun
```

Backend runs at:

`http://localhost:8080`

### 4. Configure Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔌 Main API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/expenses` | Retrieve expenses |
| POST | `/api/expenses` | Add an expense |
| GET | `/api/income` | Retrieve income records |
| POST | `/api/income` | Save monthly income |
| GET | `/api/budget` | Retrieve budget records |
| POST | `/api/budget` | Save monthly budget |
| GET | `/api/family-profile` | Retrieve family profile |
| POST | `/api/family-profile` | Save family profile |
| GET | `/api/ai/insights` | Retrieve financial insights |
| POST | `/api/ai/chat` | Interact with Gemini AI |
| POST | `/api/savings/simulate` | Run savings simulation |

## 🔐 Security

- Database credentials are configured through environment variables.
- Gemini API keys are stored on the backend.
- API keys and passwords should never be committed to GitHub.
- Environment files and generated build files are excluded using `.gitignore`.

## 🎯 Project Objective

The objective of Sthira AI is to simplify household financial management by combining expense tracking, budget planning, financial analytics, savings simulations, and AI-powered assistance in one application.

## 🔮 Future Enhancements

- User authentication and role-based access.
- Multiple family accounts.
- Cloud database integration.
- Mobile-friendly experience and progressive web app support.
- Advanced financial analytics.
- Automated recurring expense tracking.
- Notifications for budget limits and savings goals.

## 👩‍💻 Author

**PSBB Sai Niharika**

Java Full Stack Developer | React | Spring Boot | MySQL | AI Integration

---

*Built as a full-stack project to explore practical software engineering, database integration, financial analytics, and generative AI.*
