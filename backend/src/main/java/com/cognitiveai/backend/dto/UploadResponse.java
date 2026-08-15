package com.cognitiveai.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class UploadResponse {

    private Long documentId;
    private String fileName;
    private int flashcardCount;
    private String message;
}