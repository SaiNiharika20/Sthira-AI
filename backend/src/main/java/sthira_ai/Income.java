
package sthira_ai;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Column;
import jakarta.persistence.Table;

@Entity
@Table(name = "monthly_income")
public class Income {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String incomeMonth;

    @Column(nullable = false)
    private Double amount;

    // Empty constructor
    public Income() {
    }

    // Constructor
    public Income(String incomeMonth, Double amount) {
        this.incomeMonth = incomeMonth;
        this.amount = amount;
    }

    // Getters
    public Long getId() {
        return id;
    }

    public String getIncomeMonth() {
        return incomeMonth;
    }

    public Double getAmount() {
        return amount;
    }

    // Setters
    public void setIncomeMonth(String incomeMonth) {
        this.incomeMonth = incomeMonth;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }
}
