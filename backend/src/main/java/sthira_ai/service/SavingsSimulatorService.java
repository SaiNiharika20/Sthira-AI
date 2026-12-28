
package sthira_ai.service;

import org.springframework.stereotype.Service;

import sthira_ai.Expense;
import sthira_ai.repository.ExpenseRepository;
import sthira_ai.repository.IncomeRepository;
import sthira_ai.repository.FamilyProfileRepository;

import java.time.YearMonth;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class SavingsSimulatorService {

    private final ExpenseRepository expenseRepository;
    private final IncomeRepository incomeRepository;
    private final FamilyProfileRepository familyProfileRepository;

    public SavingsSimulatorService(
            ExpenseRepository expenseRepository,
            IncomeRepository incomeRepository,
            FamilyProfileRepository familyProfileRepository) {

        this.expenseRepository = expenseRepository;
        this.incomeRepository = incomeRepository;
        this.familyProfileRepository = familyProfileRepository;
    }

    public Map<String, Object> simulate(
            double expenseReduction,
            double additionalIncome,
            double extraMonthlySavings) {

        if (!Double.isFinite(expenseReduction)
                || !Double.isFinite(additionalIncome)
                || !Double.isFinite(extraMonthlySavings)
                || expenseReduction < 0
                || additionalIncome < 0
                || extraMonthlySavings < 0) {

            throw new IllegalArgumentException(
                    "All scenario amounts must be zero or greater."
            );
        }

        if (expenseReduction > 1000000000
                || additionalIncome > 1000000000
                || extraMonthlySavings > 1000000000) {

            throw new IllegalArgumentException(
                    "Amount exceeds the allowed limit."
            );
        }

        YearMonth currentMonth = YearMonth.now();
        String month = currentMonth.toString();

        // Get this month's expenses from the database.
        List<Expense> expenses = expenseRepository.findAll();

        double monthlyExpenses = expenses.stream()
                .filter(e -> e.getExpenseDate() != null)
                .filter(e -> YearMonth.from(e.getExpenseDate())
                        .equals(currentMonth))
                .mapToDouble(e -> e.getAmount() == null
                        ? 0 : e.getAmount())
                .sum();

        // Get this month's income.
        double monthlyIncome = incomeRepository.findAll().stream()
                .filter(i -> month.equals(i.getIncomeMonth()))
                .mapToDouble(i -> i.getAmount() == null
                        ? 0 : i.getAmount())
                .findFirst()
                .orElseGet(() -> familyProfileRepository.findAll()
                        .stream()
                        .findFirst()
                        .map(f -> f.getMonthlyIncome() == null
                                ? 0 : f.getMonthlyIncome())
                        .orElse(0.0));

        double currentSavings = monthlyIncome - monthlyExpenses;

        double simulatedIncome =
                monthlyIncome + additionalIncome;

        double simulatedExpenses =
                Math.max(0, monthlyExpenses - expenseReduction);

        double simulatedSavings =
                simulatedIncome - simulatedExpenses
                + extraMonthlySavings;

        Map<String, Object> projections = new LinkedHashMap<>();
        projections.put("threeMonths", simulatedSavings * 3);
        projections.put("sixMonths", simulatedSavings * 6);
        projections.put("twelveMonths", simulatedSavings * 12);

        Map<String, Object> result = new LinkedHashMap<>();

        result.put("month", month);
        result.put("currentMonthlyIncome", monthlyIncome);
        result.put("currentMonthlyExpenses", monthlyExpenses);
        result.put("currentMonthlySavings", currentSavings);

        result.put("simulatedMonthlyIncome", simulatedIncome);
        result.put("simulatedMonthlyExpenses", simulatedExpenses);
        result.put("simulatedMonthlySavings", simulatedSavings);

        result.put("additionalMonthlySavings",
                simulatedSavings - currentSavings);

        result.put("savingsProjections", projections);

        return result;
    }
}
