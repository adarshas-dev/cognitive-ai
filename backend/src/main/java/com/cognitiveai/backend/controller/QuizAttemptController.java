package com.cognitiveai.backend.controller;

import com.cognitiveai.backend.dto.QuizHistoryResponse;
import com.cognitiveai.backend.service.QuizAttemptService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quiz-attempts")
public class QuizAttemptController {

    private final QuizAttemptService quizAttemptService;

    public QuizAttemptController(
            QuizAttemptService quizAttemptService) {

        this.quizAttemptService = quizAttemptService;
    }


    @GetMapping("/history")
    public List<QuizHistoryResponse> getQuizHistory(
            Authentication authentication) {

        return quizAttemptService
                .getQuizHistory(authentication);
    }
}