
package sthira_ai.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import sthira_ai.service.SavingsSimulatorService;

import java.util.Map;

@RestController
@RequestMapping("/api/savings")
@CrossOrigin(origins = "http://localhost:5173")
public class SavingsSimulatorController {

    private final SavingsSimulatorService simulatorService;

    public SavingsSimulatorController(
            SavingsSimulatorService simulatorService) {
        this.simulatorService = simulatorService;
    }

    @PostMapping("/simulate")
    public ResponseEntity<?> simulate(
            @RequestBody Map<String, Double> request) {

        try {
            if (request == null) {
                throw new IllegalArgumentException(
                        "Request body is required."
                );
            }

            double reduction = getValue(
                    request, "expenseReduction");

            double additionalIncome = getValue(
                    request, "additionalIncome");

            double extraSavings = getValue(
                    request, "extraMonthlySavings");

            Map<String, Object> result =
                    simulatorService.simulate(
                            reduction,
                            additionalIncome,
                            extraSavings
                    );

            return ResponseEntity.ok(result);

        } catch (IllegalArgumentException | NullPointerException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }

    private double getValue(
            Map<String, Double> request,
            String key) {

        Double value = request.get(key);

        if (value == null || !Double.isFinite(value)) {
            throw new IllegalArgumentException(
                    "Invalid or missing value: " + key
            );
        }

        return value;
    }
}
