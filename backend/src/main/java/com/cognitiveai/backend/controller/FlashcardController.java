package com.cognitiveai.backend.controller;

import com.cognitiveai.backend.dto.FlashcardLibraryResponse;
import com.cognitiveai.backend.dto.FlashcardResponse;
import com.cognitiveai.backend.service.FlashcardService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/flashcards")
public class FlashcardController {

    private final FlashcardService flashcardService;

    public FlashcardController(
            FlashcardService flashcardService) {

        this.flashcardService = flashcardService;
    }


    /* =====================================================
       FLASHCARD LIBRARY

       GET /api/flashcards/my
    ===================================================== */

    @GetMapping("/my")
    public List<FlashcardLibraryResponse> getMyFlashcards(
            Authentication authentication) {

        return flashcardService
                .getMyFlashcardLibrary(authentication);
    }


    /* =====================================================
       FLASHCARDS FOR ONE DOCUMENT

       GET /api/flashcards/document/{documentId}
    ===================================================== */

    @GetMapping("/document/{documentId}")
    public List<FlashcardResponse> getFlashcards(
            @PathVariable Long documentId,
            Authentication authentication) {

        return flashcardService.getFlashcardsByDocument(
                documentId,
                authentication
        );
    }
}