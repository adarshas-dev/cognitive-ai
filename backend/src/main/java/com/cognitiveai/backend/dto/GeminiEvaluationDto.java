package com.cognitiveai.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GeminiEvaluationDto {

    private int score;

    private String status;

    private String feedback;

}