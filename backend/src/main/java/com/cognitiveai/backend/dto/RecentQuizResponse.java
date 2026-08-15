package com.cognitiveai.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class RecentQuizResponse {

    private Long attemptId;

    private String documentTitle;

    private double score;

    private int correctAnswers;

    private int totalQuestions;

    private LocalDateTime completedAt;
}