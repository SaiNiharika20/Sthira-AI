
package sthira_ai.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import sthira_ai.Expense;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

}
