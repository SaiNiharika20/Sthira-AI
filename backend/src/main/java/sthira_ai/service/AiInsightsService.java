
package sthira_ai.service;

import org.springframework.stereotype.Service;

import sthira_ai.Expense;
import sthira_ai.Income;
import sthira_ai.Budget;
import sthira_ai.FamilyProfile;

import sthira_ai.repository.ExpenseRepository;
import sthira_ai.repository.IncomeRepository;
import sthira_ai.repository.BudgetRepository;
import sthira_ai.repository.FamilyProfileRepository;

import java.time.LocalDate;
import java.time.YearMonth;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AiInsightsService {

    private final ExpenseRepository expenseRepository;
    private final IncomeRepository incomeRepository;
    private final BudgetRepository budgetRepository;
    private final FamilyProfileRepository familyProfileRepository;

    public AiInsightsService(
            ExpenseRepository expenseRepository,
            IncomeRepository incomeRepository,
            BudgetRepository budgetRepository,
            FamilyProfileRepository familyProfileRepository) {

        this.expenseRepository = expenseRepository;
        this.incomeRepository = incomeRepository;
        this.budgetRepository = budgetRepository;
        this.familyProfileRepository = familyProfileRepository;
    }

    public Map<String, Object> generateInsights() {

        YearMonth currentMonth = YearMonth.now();
        String month = currentMonth.toString();

        List<Expense> expenses = expenseRepository.findAll();

        double monthlyExpenses = expenses.stream()
                .filter(e -> e.getExpenseDate() != null)
                .filter(e -> YearMonth.from(e.getExpenseDate()).equals(currentMonth))
                .mapToDouble(e -> e.getAmount() == null ? 0 : e.getAmount())
                .sum();

        double monthlyIncome = incomeRepository.findAll().stream()
                .filter(i -> month.equals(i.getIncomeMonth()))
                .mapToDouble(i -> i.getAmount() == null ? 0 : i.getAmount())
                .findFirst()
                .orElseGet(() -> familyProfileRepository.findAll()
                        .stream()
                        .findFirst()
                        .map(f -> f.getMonthlyIncome() == null ? 0 : f.getMonthlyIncome())
                        .orElse(0.0));

        double budget = budgetRepository.findAll().stream()
                .filter(b -> month.equals(b.getBudgetMonth()))
                .mapToDouble(b -> b.getAmount() == null ? 0 : b.getAmount())
                .findFirst()
                .orElse(0.0);

        double savings = monthlyIncome - monthlyExpenses;

        double savingsRate = monthlyIncome > 0
                ? (savings / monthlyIncome) * 100
                : 0;

        double monthlySavings = Math.max(0, savings);

        Map<String, Double> projections = new LinkedHashMap<>();
        projections.put("threeMonths", monthlySavings * 3);
        projections.put("sixMonths", monthlySavings * 6);
        projections.put("twelveMonths", monthlySavings * 12);

        double budgetUsage = budget > 0
                ? (monthlyExpenses / budget) * 100
                : 0;

        int healthScore = calculateHealthScore(
                monthlyIncome, savingsRate, budgetUsage, budget);

        List<String> insights = new ArrayList<>();

        if (monthlyIncome <= 0) {
            insights.add("Add your monthly income to receive more accurate financial insights.");
        } else if (savings > 0) {
            insights.add("Your family is saving approximately ₹"
                    + Math.round(savings) + " this month.");
        } else {
            insights.add("Your expenses have reached or exceeded your monthly income. Review your spending.");
        }

        if (budget > 0) {
            if (budgetUsage > 100) {
                insights.add("Your family has exceeded the monthly budget by ₹"
                        + Math.round(monthlyExpenses - budget) + ".");
            } else {
                insights.add("You have used "
                        + Math.round(budgetUsage) + "% of your monthly budget.");
            }
        } else {
            insights.add("Set a monthly budget to monitor your spending more effectively.");
        }

        if (savingsRate >= 20) {
            insights.add("Great work! Your savings rate is healthy.");
        } else if (savingsRate > 0) {
            insights.add("Try increasing your monthly savings gradually.");
        }

        Map<String, Double> categorySpending = expenses.stream()
                .filter(e -> e.getExpenseDate() != null)
                .filter(e -> YearMonth.from(e.getExpenseDate()).equals(currentMonth))
                .collect(Collectors.groupingBy(
                        e -> e.getCategory() == null ? "Other" : e.getCategory(),
                        Collectors.summingDouble(
                                e -> e.getAmount() == null ? 0 : e.getAmount()
                        )
                ));

        Map<String, Object> result = new LinkedHashMap<>();

        result.put("month", month);
        result.put("monthlyIncome", monthlyIncome);
        result.put("monthlyExpenses", monthlyExpenses);
        result.put("monthlySavings", savings);
        result.put("savingsRate", Math.round(savingsRate * 100.0) / 100.0);
        result.put("monthlyBudget", budget);
        result.put("budgetUsage", Math.round(budgetUsage * 100.0) / 100.0);
        result.put("financialHealthScore", healthScore);
        result.put("savingsProjections", projections);
        result.put("categorySpending", categorySpending);
        result.put("insights", insights);

        return result;
    }

    private int calculateHealthScore(
            double income,
            double savingsRate,
            double budgetUsage,
            double budget) {

        int score = 30;

        if (income > 0) {
            if (savingsRate >= 20) {
                score += 35;
            } else if (savingsRate >= 10) {
                score += 25;
            } else if (savingsRate > 0) {
                score += 15;
            }
        }

        if (budget > 0) {
            if (budgetUsage <= 80) {
                score += 25;
            } else if (budgetUsage <= 100) {
                score += 15;
            }
        } else {
            score += 5;
        }

        if (savingsRate > 0) {
            score += 10;
        }

        return Math.min(100, Math.max(0, score));
    }
}
