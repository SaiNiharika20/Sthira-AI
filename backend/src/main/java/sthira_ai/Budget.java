
package sthira_ai;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Column;
import jakarta.persistence.Table;

@Entity
@Table(name = "monthly_budget")
public class Budget {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String budgetMonth;

    @Column(nullable = false)
    private Double amount;

    public Budget() {
    }

    public Budget(String budgetMonth, Double amount) {
        this.budgetMonth = budgetMonth;
        this.amount = amount;
    }

    public Long getId() {
        return id;
    }

    public String getBudgetMonth() {
        return budgetMonth;
    }

    public Double getAmount() {
        return amount;
    }

    public void setBudgetMonth(String budgetMonth) {
        this.budgetMonth = budgetMonth;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }
}
