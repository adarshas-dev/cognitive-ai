package com.cognitiveai.backend.service;

import com.cognitiveai.backend.dto.GeminiEvaluationDto;
import com.cognitiveai.backend.dto.QuizEvaluationRequest;
import com.cognitiveai.backend.dto.QuizEvaluationResponse;
import com.cognitiveai.backend.entity.Flashcard;
import com.cognitiveai.backend.entity.QuizAttempt;
import com.cognitiveai.backend.entity.QuizAttemptAnswer;
import com.cognitiveai.backend.entity.User;
import com.cognitiveai.backend.repository.FlashcardRepository;
import com.cognitiveai.backend.repository.QuizAttemptAnswerRepository;
import com.cognitiveai.backend.repository.QuizAttemptRepository;
import com.cognitiveai.backend.repository.UserRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
public class QuizEvaluationService {

    private final FlashcardRepository flashcardRepository;
    private final QuizAttemptRepository quizAttemptRepository;
    private final QuizAttemptAnswerRepository quizAttemptAnswerRepository;
    private final UserRepository userRepository;
    private final GeminiService geminiService;

    private final ObjectMapper objectMapper = new ObjectMapper();

    public QuizEvaluationService(
            FlashcardRepository flashcardRepository,
            QuizAttemptRepository quizAttemptRepository,
            QuizAttemptAnswerRepository quizAttemptAnswerRepository,
            UserRepository userRepository,
            GeminiService geminiService) {

        this.flashcardRepository = flashcardRepository;
        this.quizAttemptRepository = quizAttemptRepository;
        this.quizAttemptAnswerRepository = quizAttemptAnswerRepository;
        this.userRepository = userRepository;
        this.geminiService = geminiService;
    }

    @Transactional
    public QuizEvaluationResponse evaluate(
            QuizEvaluationRequest request,
            Authentication authentication) {

        /*
         * --------------------------------------------------
         * 1. Validate authenticated user
         * --------------------------------------------------
         */

        User user = userRepository
                .findByEmail(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found.")
                );

        /*
         * --------------------------------------------------
         * 2. Validate quiz attempt ownership
         * --------------------------------------------------
         */

        QuizAttempt attempt = quizAttemptRepository
                .findByIdAndUserId(
                        request.getAttemptId(),
                        user.getId()
                )
                .orElseThrow(() ->
                        new RuntimeException(
                                "Quiz attempt not found."
                        )
                );

        /*
         * --------------------------------------------------
         * 3. Prevent answering a completed quiz
         * --------------------------------------------------
         */

        if (attempt.isCompleted()) {
            throw new RuntimeException(
                    "This quiz has already been completed."
            );
        }

        /*
         * --------------------------------------------------
         * 4. Validate flashcard
         * --------------------------------------------------
         */

        Flashcard flashcard = flashcardRepository
                .findById(request.getFlashcardId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Flashcard not found."
                        )
                );

        /*
         * --------------------------------------------------
         * 5. Make sure flashcard belongs to this quiz
         * --------------------------------------------------
         */

        if (!flashcard.getDocument()
                .getId()
                .equals(attempt.getDocument().getId())) {

            throw new RuntimeException(
                    "This flashcard does not belong to this quiz."
            );
        }

        /*
         * --------------------------------------------------
         * 6. Prevent duplicate answer
         * --------------------------------------------------
         */

        boolean alreadyAnswered =
                quizAttemptAnswerRepository
                        .existsByAttemptIdAndFlashcardId(
                                attempt.getId(),
                                flashcard.getId()
                        );

        if (alreadyAnswered) {
            throw new RuntimeException(
                    "This question has already been answered."
            );
        }

        /*
         * --------------------------------------------------
         * 7. Validate user answer
         * --------------------------------------------------
         */

        if (request.getUserAnswer() == null ||
                request.getUserAnswer().trim().isEmpty()) {

            throw new IllegalArgumentException(
                    "Answer cannot be empty."
            );
        }

        String userAnswer =
                request.getUserAnswer().trim();

        /*
         * --------------------------------------------------
         * 8. AI evaluation
         * --------------------------------------------------
         */

        String aiResponse;

        try {

            aiResponse = geminiService.evaluateAnswer(
                    flashcard.getQuestion(),
                    flashcard.getAnswer(),
                    userAnswer
            );

            System.out.println("AI RESPONSE RECEIVED");

        } catch (Exception e) {

            System.out.println("AI CALL FAILED");
            e.printStackTrace();

            return saveFallbackEvaluation(
                    attempt,
                    flashcard,
                    userAnswer,
                    "AI service failed. Try again later."
            );
        }

        /*
         * --------------------------------------------------
         * 9. Handle null / quota response
         * --------------------------------------------------
         */

        if (aiResponse == null ||
                aiResponse.contains("QUOTA_EXCEEDED")) {

            return saveFallbackEvaluation(
                    attempt,
                    flashcard,
                    userAnswer,
                    "Daily AI limit reached."
            );
        }

        /*
         * --------------------------------------------------
         * 10. Clean Gemini JSON
         * --------------------------------------------------
         */

        String cleanResponse =
                cleanJson(aiResponse);

        GeminiEvaluationDto dto;

        try {

            dto = objectMapper.readValue(
                    cleanResponse,
                    GeminiEvaluationDto.class
            );

        } catch (Exception ex) {

            System.out.println("PARSE FAILED:");
            System.out.println(cleanResponse);

            return saveFallbackEvaluation(
                    attempt,
                    flashcard,
                    userAnswer,
                    "AI response parsing failed."
            );
        }

        /*
         * --------------------------------------------------
         * 11. Validate status
         * --------------------------------------------------
         */

        String status = dto.getStatus() != null
                ? dto.getStatus().toUpperCase()
                : "INCORRECT";

        if (!status.equals("CORRECT") &&
                !status.equals("PARTIAL") &&
                !status.equals("INCORRECT")) {

            status = "PARTIAL";
        }

        /*
         * --------------------------------------------------
         * 12. Validate AI score
         * --------------------------------------------------
         */

        int score = dto.getScore();

        if (score < 0 || score > 10) {
            score = 0;
        }

        /*
         * --------------------------------------------------
         * 13. Save evaluation
         * --------------------------------------------------
         */

        QuizAttemptAnswer answer =
                QuizAttemptAnswer.builder()
                        .attempt(attempt)
                        .flashcard(flashcard)
                        .userAnswer(userAnswer)
                        .score(score)
                        .status(status)
                        .feedback(dto.getFeedback())
                        .createdAt(LocalDateTime.now())
                        .build();

        quizAttemptAnswerRepository.save(answer);

        /*
         * --------------------------------------------------
         * 14. Update quiz attempt
         * --------------------------------------------------
         */

        updateAttemptProgress(attempt, status);

        return new QuizEvaluationResponse(
                score,
                status,
                dto.getFeedback(),
                flashcard.getAnswer()
        );
    }

    /*
     * ======================================================
     * FALLBACK EVALUATION
     * ======================================================
     */

    private QuizEvaluationResponse saveFallbackEvaluation(
            QuizAttempt attempt,
            Flashcard flashcard,
            String userAnswer,
            String message) {

        String correct =
                flashcard.getAnswer().toLowerCase();

        String user =
                userAnswer.toLowerCase();

        int score;
        String status;

        if (user.contains(correct) ||
                correct.contains(user)) {

            score = 8;
            status = "CORRECT";

        } else if (
                user.length() > 3 &&
                        correct.contains(
                                user.substring(
                                        0,
                                        Math.min(5, user.length())
                                )
                        )
        ) {

            score = 5;
            status = "PARTIAL";

        } else {

            score = 2;
            status = "INCORRECT";
        }

        QuizAttemptAnswer answer =
                QuizAttemptAnswer.builder()
                        .attempt(attempt)
                        .flashcard(flashcard)
                        .userAnswer(userAnswer)
                        .score(score)
                        .status(status)
                        .feedback(
                                message +
                                        " (Fallback used)"
                        )
                        .createdAt(LocalDateTime.now())
                        .build();

        quizAttemptAnswerRepository.save(answer);

        updateAttemptProgress(
                attempt,
                status
        );

        return new QuizEvaluationResponse(
                score,
                status,
                message + " (Fallback used)",
                flashcard.getAnswer()
        );
    }

    /*
     * ======================================================
     * UPDATE ATTEMPT
     * ======================================================
     */

    private void updateAttemptProgress(
            QuizAttempt attempt,
            String status) {

        /*
         * Only CORRECT answers count toward
         * the final quiz result.
         */
        if ("CORRECT".equals(status)) {

            attempt.setCorrectAnswers(
                    attempt.getCorrectAnswers() + 1
            );
        }

        long answeredQuestions =
                quizAttemptAnswerRepository
                        .countByAttemptId(
                                attempt.getId()
                        );

        /*
         * Quiz is finished once every question
         * has been answered.
         */
        if (answeredQuestions >=
                attempt.getTotalQuestions()) {

            int correct =
                    attempt.getCorrectAnswers();

            double finalScore =
                    (correct * 100.0)
                            / attempt.getTotalQuestions();

            attempt.setScore(finalScore);
            attempt.setCompleted(true);
            attempt.setCompletedAt(
                    LocalDateTime.now()
            );
        }

        quizAttemptRepository.save(attempt);
    }

    /*
     * ======================================================
     * CLEAN JSON
     * ======================================================
     */

    private String cleanJson(String response) {

        if (response == null) {
            return "";
        }

        response = response
                .replaceAll("```json", "")
                .replaceAll("```", "");

        int firstBrace =
                response.indexOf("{");

        if (firstBrace != -1) {
            response =
                    response.substring(firstBrace);
        }

        int lastBrace =
                response.lastIndexOf("}");

        if (lastBrace != -1) {
            response =
                    response.substring(
                            0,
                            lastBrace + 1
                    );
        }

        return response.trim();
    }
}