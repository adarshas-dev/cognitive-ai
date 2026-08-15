package com.cognitiveai.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class QuizEvaluationResponse {

    private int score;

    private String status;

    private String feedback;

    private String correctAnswer;

}