
package sthira_ai.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import sthira_ai.Income;
import sthira_ai.service.IncomeService;

import java.util.List;

@RestController
@RequestMapping("/api/income")
@CrossOrigin(origins = "http://localhost:5173")
public class IncomeController {

    private final IncomeService incomeService;

    public IncomeController(IncomeService incomeService) {
        this.incomeService = incomeService;
    }

    // Save or update monthly income
    @PostMapping
    public ResponseEntity<Income> saveIncome(@RequestBody Income income) {
        Income savedIncome = incomeService.saveIncome(income);
        return ResponseEntity.ok(savedIncome);
    }

    // Get all monthly income records
    @GetMapping
    public ResponseEntity<List<Income>> getAllIncome() {
        return ResponseEntity.ok(incomeService.getAllIncome());
    }

    // Get income for a particular month
    @GetMapping("/{month}")
    public ResponseEntity<Income> getIncomeByMonth(
            @PathVariable String month) {

        Income income = incomeService.getIncomeByMonth(month);

        if (income == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(income);
    }
}
