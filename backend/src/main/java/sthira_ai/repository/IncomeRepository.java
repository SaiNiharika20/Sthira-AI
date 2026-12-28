
package sthira_ai.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import sthira_ai.Income;

import java.util.Optional;

public interface IncomeRepository extends JpaRepository<Income, Long> {

    Optional<Income> findByIncomeMonth(String incomeMonth);

}
