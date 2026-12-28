
package sthira_ai.service;

import org.springframework.stereotype.Service;
import sthira_ai.FamilyProfile;
import sthira_ai.repository.FamilyProfileRepository;

import java.util.List;

@Service
public class FamilyProfileService {

    private final FamilyProfileRepository repository;

    public FamilyProfileService(FamilyProfileRepository repository) {
        this.repository = repository;
    }

    public List<FamilyProfile> getAllProfiles() {
        return repository.findAll();
    }

    public FamilyProfile saveProfile(FamilyProfile profile) {
        return repository.save(profile);
    }

    public void deleteProfile(Long id) {
        repository.deleteById(id);
    }
}
