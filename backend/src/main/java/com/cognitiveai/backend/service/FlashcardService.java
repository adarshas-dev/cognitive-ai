package com.cognitiveai.backend.service;

import com.cognitiveai.backend.dto.FlashcardDto;
import com.cognitiveai.backend.dto.FlashcardResponse;
import com.cognitiveai.backend.entity.Document;
import com.cognitiveai.backend.entity.Flashcard;
import com.cognitiveai.backend.repository.FlashcardRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FlashcardService {

    private final FlashcardRepository flashcardRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public FlashcardService(FlashcardRepository flashcardRepository) {
        this.flashcardRepository = flashcardRepository;
    }

    public void saveFlashcards(String response, Document document) {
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
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse AI response", e);
        }
    }

//    public List<Flashcard> getFlashcardsByDocument(Long documentId) {
//        return flashcardRepository.findByDocumentId(documentId);
//    }

    public List<FlashcardResponse> getFlashcardsByDocument(Long documentId) {

        return flashcardRepository.findByDocumentId(documentId)
                .stream()
                .map(f -> new FlashcardResponse(
                        f.getId(),
                        f.getQuestion(),
                        f.getAnswer()
                ))
                .toList();
    }
}