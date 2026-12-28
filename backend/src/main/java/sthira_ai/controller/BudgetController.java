
package sthira_ai.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import sthira_ai.Budget;
import sthira_ai.service.BudgetService;

import java.util.List;

@RestController
@RequestMapping("/api/budget")
@CrossOrigin(origins = "http://localhost:5173")
public class BudgetController {

    private final BudgetService budgetService;

    public BudgetController(BudgetService budgetService) {
        this.budgetService = budgetService;
    }

    // Save or update monthly budget
    @PostMapping
    public Budget saveBudget(@RequestBody Budget budget) {
        return budgetService.saveBudget(budget);
    }

    // Get all budgets
    @GetMapping
    public List<Budget> getAllBudgets() {
        return budgetService.getAllBudgets();
    }

    // Get budget for a particular month
    @GetMapping("/{month}")
    public ResponseEntity<Budget> getBudgetByMonth(
            @PathVariable String month) {

        Budget budget = budgetService.getBudgetByMonth(month);

        if (budget == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(budget);
    }

    // Delete monthly budget
    @DeleteMapping("/{month}")
    public ResponseEntity<Void> deleteBudget(
            @PathVariable String month) {

        boolean deleted = budgetService.deleteBudget(month);

        if (!deleted) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.noContent().build();
    }
}
