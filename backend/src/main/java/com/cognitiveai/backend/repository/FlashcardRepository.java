package com.cognitiveai.backend.repository;

import com.cognitiveai.backend.entity.Document;
import com.cognitiveai.backend.entity.Flashcard;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FlashcardRepository
        extends JpaRepository<Flashcard, Long> {

    List<Flashcard> findByDocument(Document document);

}