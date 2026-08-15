package com.cognitiveai.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class QuizHistoryResponse {

    private Long attemptId;

    private Long documentId;

    private String documentTitle;

    private double score;

    private int correctAnswers;

    private int totalQuestions;

    private LocalDateTime completedAt;
}