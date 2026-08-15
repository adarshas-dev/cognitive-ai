package com.cognitiveai.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class QuizStartResponse {

    private Long attemptId;

    private int totalQuestions;
}