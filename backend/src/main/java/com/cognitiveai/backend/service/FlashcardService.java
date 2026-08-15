package com.cognitiveai.backend.service;

import com.cognitiveai.backend.dto.FlashcardDto;
import com.cognitiveai.backend.dto.FlashcardLibraryResponse;
import com.cognitiveai.backend.dto.FlashcardResponse;
import com.cognitiveai.backend.entity.Document;
import com.cognitiveai.backend.entity.Flashcard;
import com.cognitiveai.backend.entity.User;
import com.cognitiveai.backend.exception.AiResponseException;
import com.cognitiveai.backend.repository.DocumentRepository;
import com.cognitiveai.backend.repository.FlashcardRepository;
import com.cognitiveai.backend.repository.UserRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FlashcardService {

    private final FlashcardRepository flashcardRepository;
    private final DocumentRepository documentRepository;
    private final UserRepository userRepository;

    private final ObjectMapper objectMapper = new ObjectMapper();

    public FlashcardService(
            FlashcardRepository flashcardRepository,
            DocumentRepository documentRepository,
            UserRepository userRepository) {

        this.flashcardRepository = flashcardRepository;
        this.documentRepository = documentRepository;
        this.userRepository = userRepository;
    }


    /* =====================================================
       SAVE FLASHCARDS
    ===================================================== */

    public int saveFlashcards(
            String response,
            Document document) {

        try {

            List<FlashcardDto> flashcards =
                    objectMapper.readValue(
                            response,
                            new TypeReference<List<FlashcardDto>>() {
                            }
                    );

            for (FlashcardDto dto : flashcards) {

                Flashcard flashcard = new Flashcard();

                flashcard.setQuestion(dto.getQuestion());
                flashcard.setAnswer(dto.getAnswer());
                flashcard.setDocument(document);

                flashcardRepository.save(flashcard);
            }

            return flashcards.size();

        } catch (Exception e) {

            throw new AiResponseException(
                    "Failed to parse AI response",
                    e
            );
        }
    }


    /* =====================================================
       GET FLASHCARDS FOR ONE DOCUMENT

       Existing secure endpoint.
    ===================================================== */

    public List<FlashcardResponse> getFlashcardsByDocument(
            Long documentId,
            Authentication authentication) {

        User user = userRepository
                .findByEmail(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found.")
                );

        return flashcardRepository
                .findByDocumentIdAndDocumentUserId(
                        documentId,
                        user.getId()
                )
                .stream()
                .map(f -> new FlashcardResponse(
                        f.getId(),
                        f.getQuestion(),
                        f.getAnswer()
                ))
                .toList();
    }


    /* =====================================================
       FLASHCARD LIBRARY

       Returns documents belonging to the authenticated
       user that have generated flashcards.
    ===================================================== */

    public List<FlashcardLibraryResponse>
    getMyFlashcardLibrary(
            Authentication authentication) {

        User user = userRepository
                .findByEmail(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found.")
                );

        Long userId = user.getId();

        List<Document> documents =
                documentRepository
                        .findByUserIdOrderByUploadedAtDesc(userId);

        return documents.stream()

                .map(document -> {

                    long flashcardCount =
                            flashcardRepository
                                    .countByDocumentId(
                                            document.getId()
                                    );

                    return new FlashcardLibraryResponse(
                            document.getId(),
                            document.getTitle(),
                            document.getFileName(),
                            flashcardCount
                    );
                })

                .filter(item ->
                        item.getFlashcardCount() > 0
                )

                .toList();
    }
}