
package sthira_ai.service;

import org.springframework.stereotype.Service;

import sthira_ai.Income;
import sthira_ai.repository.IncomeRepository;

import java.util.List;

@Service
public class IncomeService {

    private final IncomeRepository incomeRepository;

    public IncomeService(IncomeRepository incomeRepository) {
        this.incomeRepository = incomeRepository;
    }

    // Save or update monthly income
    public Income saveIncome(Income income) {

        Income existingIncome = incomeRepository
                .findByIncomeMonth(income.getIncomeMonth())
                .orElse(null);

        if (existingIncome != null) {
            existingIncome.setAmount(income.getAmount());
            return incomeRepository.save(existingIncome);
        }

        return incomeRepository.save(income);
    }

    // Get all income records
    public List<Income> getAllIncome() {
        return incomeRepository.findAll();
    }

    // Get income for a particular month
    public Income getIncomeByMonth(String month) {
        return incomeRepository.findByIncomeMonth(month)
                .orElse(null);
    }

    // Delete income for a particular month
    public boolean deleteIncomeByMonth(String month) {

        Income income = incomeRepository
                .findByIncomeMonth(month)
                .orElse(null);

        if (income == null) {
            return false;
        }

        incomeRepository.delete(income);
        return true;
    }
}
