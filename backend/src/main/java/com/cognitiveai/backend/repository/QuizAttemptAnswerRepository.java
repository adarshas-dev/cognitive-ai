package com.cognitiveai.backend.repository;

import com.cognitiveai.backend.entity.QuizAttemptAnswer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface QuizAttemptAnswerRepository
        extends JpaRepository<QuizAttemptAnswer, Long> {

    boolean existsByAttemptIdAndFlashcardId(
            Long attemptId,
            Long flashcardId
    );

    long countByAttemptId(Long attemptId);

    long countByAttemptIdAndStatus(
            Long attemptId,
            String status
    );

    Optional<QuizAttemptAnswer> findByAttemptIdAndFlashcardId(
            Long attemptId,
            Long flashcardId
    );
}