
package sthira_ai.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import sthira_ai.FamilyProfile;

@Repository
public interface FamilyProfileRepository
        extends JpaRepository<FamilyProfile, Long> {
}
