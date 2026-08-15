package com.cognitiveai.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class QuizEvaluationRequest {

    private Long attemptId;

    private Long flashcardId;

    private String userAnswer;
}