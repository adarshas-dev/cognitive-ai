package com.cognitiveai.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
public class DashboardStatsResponse {

    private long documents;

    private long flashcards;

    private long quizzesTaken;

    private double averageScore;

    private List<RecentQuizResponse> recentQuizzes;
}