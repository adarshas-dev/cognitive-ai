package com.cognitiveai.backend.service;

import com.cognitiveai.backend.dto.QuizHistoryResponse;
import com.cognitiveai.backend.entity.Document;
import com.cognitiveai.backend.entity.QuizAttempt;
import com.cognitiveai.backend.entity.User;
import com.cognitiveai.backend.repository.QuizAttemptRepository;
import com.cognitiveai.backend.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class QuizAttemptService {

    private final QuizAttemptRepository quizAttemptRepository;
    private final UserRepository userRepository;

    public QuizAttemptService(
            QuizAttemptRepository quizAttemptRepository,
            UserRepository userRepository) {

        this.quizAttemptRepository = quizAttemptRepository;
        this.userRepository = userRepository;
    }


    public List<QuizHistoryResponse> getQuizHistory(
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository
                .findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found.")
                );

        Long userId = user.getId();

        return quizAttemptRepository
                .findByUserIdAndCompletedTrueOrderByCompletedAtDesc(userId)
                .stream()
                .map(this::toResponse)
                .toList();
    }


    private QuizHistoryResponse toResponse(
            QuizAttempt attempt) {

        Document document = attempt.getDocument();

        String documentTitle = document.getTitle();

        if (documentTitle == null || documentTitle.isBlank()) {
            documentTitle = document.getFileName();
        }

        return new QuizHistoryResponse(
                attempt.getId(),
                document.getId(),
                documentTitle,
                attempt.getScore(),
                attempt.getCorrectAnswers(),
                attempt.getTotalQuestions(),
                attempt.getCompletedAt()
        );
    }
}