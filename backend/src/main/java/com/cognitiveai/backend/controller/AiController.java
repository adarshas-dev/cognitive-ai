package com.cognitiveai.backend.controller;

import com.cognitiveai.backend.service.GeminiService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AiController {

    private final GeminiService geminiService;

    public AiController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @GetMapping("/api/ai/test")
    public String test() {
        return geminiService.ask("Explain Spring Boot in one sentence.");
    }
}