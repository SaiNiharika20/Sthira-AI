
package sthira_ai;

import jakarta.persistence.*;

@Entity
@Table(name = "family_profile")
public class FamilyProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String familyName;

    private Integer totalMembers;

    private Integer earningMembers;

    private Integer dependents;

    private Double monthlyIncome;

    private Double monthlySavingsTarget;

    public FamilyProfile() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFamilyName() {
        return familyName;
    }

    public void setFamilyName(String familyName) {
        this.familyName = familyName;
    }

    public Integer getTotalMembers() {
        return totalMembers;
    }

    public void setTotalMembers(Integer totalMembers) {
        this.totalMembers = totalMembers;
    }

    public Integer getEarningMembers() {
        return earningMembers;
    }

    public void setEarningMembers(Integer earningMembers) {
        this.earningMembers = earningMembers;
    }

    public Integer getDependents() {
        return dependents;
    }

    public void setDependents(Integer dependents) {
        this.dependents = dependents;
    }

    public Double getMonthlyIncome() {
        return monthlyIncome;
    }

    public void setMonthlyIncome(Double monthlyIncome) {
        this.monthlyIncome = monthlyIncome;
    }

    public Double getMonthlySavingsTarget() {
        return monthlySavingsTarget;
    }

    public void setMonthlySavingsTarget(Double monthlySavingsTarget) {
        this.monthlySavingsTarget = monthlySavingsTarget;
    }
}
