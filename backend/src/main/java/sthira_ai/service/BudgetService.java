
package sthira_ai.service;

import org.springframework.stereotype.Service;
import sthira_ai.Budget;
import sthira_ai.repository.BudgetRepository;

import java.util.List;

@Service
public class BudgetService {

    private final BudgetRepository budgetRepository;

    public BudgetService(BudgetRepository budgetRepository) {
        this.budgetRepository = budgetRepository;
    }

    // Save or update monthly budget
    public Budget saveBudget(Budget budget) {

        Budget existingBudget = budgetRepository
                .findByBudgetMonth(budget.getBudgetMonth())
                .orElse(null);

        if (existingBudget != null) {
            existingBudget.setAmount(budget.getAmount());
            return budgetRepository.save(existingBudget);
        }

        return budgetRepository.save(budget);
    }

    // Get all monthly budgets
    public List<Budget> getAllBudgets() {
        return budgetRepository.findAll();
    }

    // Get budget for a particular month
    public Budget getBudgetByMonth(String month) {
        return budgetRepository.findByBudgetMonth(month)
                .orElse(null);
    }

    // Delete budget for a particular month
    public boolean deleteBudget(String month) {

        Budget budget = budgetRepository
                .findByBudgetMonth(month)
                .orElse(null);

        if (budget == null) {
            return false;
        }

        budgetRepository.delete(budget);
        return true;
    }
}
