package com.cognitiveai.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class QuizFinishRequest {

    private Long documentId;

    private int totalQuestions;

    private int correctAnswers;
}