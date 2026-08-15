package com.cognitiveai.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FlashcardLibraryResponse {

    private Long documentId;

    private String title;

    private String fileName;

    private long flashcardCount;
}