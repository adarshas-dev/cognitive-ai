package com.cognitiveai.backend.controller;

import com.cognitiveai.backend.dto.FlashcardResponse;
import com.cognitiveai.backend.entity.Flashcard;
import com.cognitiveai.backend.service.FlashcardService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/flashcards")
public class FlashcardController {

    private final FlashcardService flashcardService;

    public FlashcardController(FlashcardService flashcardService) {
        this.flashcardService = flashcardService;
    }

    @GetMapping("/document/{documentId}")
    public List<FlashcardResponse> getFlashcards(
            @PathVariable Long documentId) {

        return flashcardService.getFlashcardsByDocument(documentId);
    }
}