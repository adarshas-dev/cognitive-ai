package com.cognitiveai.backend.service;

import com.cognitiveai.backend.dto.QuizStartRequest;
import com.cognitiveai.backend.dto.QuizStartResponse;
import com.cognitiveai.backend.entity.Document;
import com.cognitiveai.backend.entity.QuizAttempt;
import com.cognitiveai.backend.entity.User;
import com.cognitiveai.backend.repository.DocumentRepository;
import com.cognitiveai.backend.repository.QuizAttemptRepository;
import com.cognitiveai.backend.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class QuizService {

    private final QuizAttemptRepository quizAttemptRepository;
    private final UserRepository userRepository;
    private final DocumentRepository documentRepository;

    public QuizService(
            QuizAttemptRepository quizAttemptRepository,
            UserRepository userRepository,
            DocumentRepository documentRepository) {

        this.quizAttemptRepository = quizAttemptRepository;
        this.userRepository = userRepository;
        this.documentRepository = documentRepository;
    }

    public QuizStartResponse startQuiz(
            QuizStartRequest request,
            Authentication authentication) {

        User user = userRepository
                .findByEmail(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found.")
                );

        Document document = documentRepository
                .findById(request.getDocumentId())
                .orElseThrow(() ->
                        new RuntimeException("Document not found.")
                );

        /*
         * Security check:
         * The authenticated user must own the document.
         */
        if (!document.getUser().getId().equals(user.getId())) {
            throw new RuntimeException(
                    "You do not have access to this document."
            );
        }

        /*
         * The quiz currently uses all flashcards
         * returned for the document.
         */
        int totalQuestions = document.getFlashcards().size();

        if (totalQuestions == 0) {
            throw new RuntimeException(
                    "No flashcards available for this quiz."
            );
        }

        QuizAttempt attempt = QuizAttempt.builder()
                .user(user)
                .document(document)
                .totalQuestions(totalQuestions)
                .correctAnswers(0)
                .score(0)
                .completed(false)
                .startedAt(LocalDateTime.now())
                .build();

        attempt = quizAttemptRepository.save(attempt);

        return new QuizStartResponse(
                attempt.getId(),
                totalQuestions
        );
    }
}