
package sthira_ai.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import sthira_ai.Budget;

import java.util.Optional;

public interface BudgetRepository extends JpaRepository<Budget, Long> {

    Optional<Budget> findByBudgetMonth(String budgetMonth);

}
