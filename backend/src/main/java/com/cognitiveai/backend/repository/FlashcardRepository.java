package com.cognitiveai.backend.repository;

import com.cognitiveai.backend.entity.Flashcard;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FlashcardRepository
        extends JpaRepository<Flashcard, Long> {

    List<Flashcard> findByDocumentId(Long documentId);

    long countByDocumentId(Long documentId);

    long countByDocumentUserId(Long userId);

    List<Flashcard> findByDocumentIdAndDocumentUserId(
            Long documentId,
            Long userId
    );
}