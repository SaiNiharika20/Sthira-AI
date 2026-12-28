
package sthira_ai.controller;

import org.springframework.web.bind.annotation.*;
import sthira_ai.FamilyProfile;
import sthira_ai.service.FamilyProfileService;

import java.util.List;

@RestController
@RequestMapping("/api/family-profile")
@CrossOrigin(origins = "http://localhost:5173")
public class FamilyProfileController {

    private final FamilyProfileService service;

    public FamilyProfileController(FamilyProfileService service) {
        this.service = service;
    }

    @GetMapping
    public List<FamilyProfile> getAllProfiles() {
        return service.getAllProfiles();
    }

    @PostMapping
    public FamilyProfile saveProfile(@RequestBody FamilyProfile profile) {
        return service.saveProfile(profile);
    }

    @DeleteMapping("/{id}")
    public void deleteProfile(@PathVariable Long id) {
        service.deleteProfile(id);
    }
}
