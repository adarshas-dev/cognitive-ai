package com.cognitiveai.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class FlashcardResponse {

    private Long id;
    private String question;
    private String answer;
}