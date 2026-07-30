package com.cognitiveai.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class UploadResponse {

    private Long documentId;
    private String fileName;
    private String message;

}