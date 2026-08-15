package com.cognitiveai.backend.controller;

import com.cognitiveai.backend.dto.QuizEvaluationRequest;
import com.cognitiveai.backend.dto.QuizEvaluationResponse;
import com.cognitiveai.backend.dto.QuizStartRequest;
import com.cognitiveai.backend.dto.QuizStartResponse;
import com.cognitiveai.backend.service.QuizEvaluationService;
import com.cognitiveai.backend.service.QuizService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/quiz")
public class QuizController {

    private final QuizEvaluationService quizEvaluationService;
    private final QuizService quizService;

    public QuizController(
            QuizEvaluationService quizEvaluationService,
            QuizService quizService) {

        this.quizEvaluationService =
                quizEvaluationService;

        this.quizService = quizService;
    }

    @PostMapping("/start")
    public QuizStartResponse startQuiz(
            @RequestBody QuizStartRequest request,
            Authentication authentication) {

        return quizService.startQuiz(
                request,
                authentication
        );
    }

    @PostMapping("/evaluate")
    public QuizEvaluationResponse evaluate(
            @RequestBody QuizEvaluationRequest request,
            Authentication authentication) {

        return quizEvaluationService.evaluate(
                request,
                authentication
        );
    }
}