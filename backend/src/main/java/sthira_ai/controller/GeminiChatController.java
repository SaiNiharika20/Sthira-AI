
package sthira_ai.controller;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import sthira_ai.dto.ChatRequest;
import sthira_ai.service.GeminiChatService;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "http://localhost:5173")
public class GeminiChatController {

    private final GeminiChatService geminiChatService;

    public GeminiChatController(
            GeminiChatService geminiChatService) {
        this.geminiChatService = geminiChatService;
    }

    @PostMapping("/chat")
    public ResponseEntity<Map<String, String>> chat(
            @Valid @RequestBody ChatRequest request) {

        try {
            String answer = geminiChatService.chat(
                request.message()
            );

            return ResponseEntity.ok(
                Map.of("answer", answer)
            );

        } catch (Exception exception) {

            exception.printStackTrace();

            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of(
                        "error",
                        "Unable to generate an AI response. Please try again."
                    ));
        }
    }
}
