package com.cognitiveai.backend.service;

import com.cognitiveai.backend.dto.DashboardStatsResponse;
import com.cognitiveai.backend.dto.RecentQuizResponse;
import com.cognitiveai.backend.entity.Document;
import com.cognitiveai.backend.entity.QuizAttempt;
import com.cognitiveai.backend.entity.User;
import com.cognitiveai.backend.repository.DocumentRepository;
import com.cognitiveai.backend.repository.FlashcardRepository;
import com.cognitiveai.backend.repository.QuizAttemptRepository;
import com.cognitiveai.backend.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DashboardService {

    private final UserRepository userRepository;
    private final DocumentRepository documentRepository;
    private final FlashcardRepository flashcardRepository;
    private final QuizAttemptRepository quizAttemptRepository;

    public DashboardService(
            UserRepository userRepository,
            DocumentRepository documentRepository,
            FlashcardRepository flashcardRepository,
            QuizAttemptRepository quizAttemptRepository) {

        this.userRepository = userRepository;
        this.documentRepository = documentRepository;
        this.flashcardRepository = flashcardRepository;
        this.quizAttemptRepository = quizAttemptRepository;
    }

    public DashboardStatsResponse getStats(
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository
                .findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found.")
                );

        Long userId = user.getId();

        /*
         * Documents
         */
        long documentCount =
                documentRepository.countByUserId(userId);

        /*
         * Flashcards
         */
        long flashcardCount =
                flashcardRepository
                        .countByDocumentUserId(userId);

        /*
         * Completed quizzes
         */
        long quizzesTaken =
                quizAttemptRepository
                        .countByUserIdAndCompletedTrue(userId);

        /*
         * Average score
         */
        double averageScore =
                quizAttemptRepository
                        .findAverageScoreByUserIdAndCompletedTrue(
                                userId
                        )
                        .orElse(0.0);

        averageScore =
                Math.round(averageScore * 10.0) / 10.0;

        /*
         * Recent quizzes
         */
        List<RecentQuizResponse> recentQuizzes =
                quizAttemptRepository
                        .findTop3ByUserIdAndCompletedTrueOrderByCompletedAtDesc(
                                userId
                        )
                        .stream()
                        .map(this::toRecentQuizResponse)
                        .toList();;

        /*
         * Dashboard response
         */
        return new DashboardStatsResponse(
                documentCount,
                flashcardCount,
                quizzesTaken,
                averageScore,
                recentQuizzes
        );
    }


    /*
     * Convert QuizAttempt → RecentQuizResponse
     */
    private RecentQuizResponse toRecentQuizResponse(
            QuizAttempt attempt) {

        Document document = attempt.getDocument();

        String documentTitle = document.getTitle();

        if (documentTitle == null || documentTitle.isBlank()) {
            documentTitle = document.getFileName();
        }

        return new RecentQuizResponse(
                attempt.getId(),
                documentTitle,
                attempt.getScore(),
                attempt.getCorrectAnswers(),
                attempt.getTotalQuestions(),
                attempt.getCompletedAt()
        );
    }
}