package com.cognitiveai.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class QuizFinishResponse {

    private Long attemptId;

    private int totalQuestions;

    private int correctAnswers;

    private double score;
}