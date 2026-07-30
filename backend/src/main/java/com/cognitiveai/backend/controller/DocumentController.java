package com.cognitiveai.backend.controller;

import com.cognitiveai.backend.dto.UploadResponse;
import com.cognitiveai.backend.service.DocumentService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    private final DocumentService documentService;

    public DocumentController(DocumentService documentService) {
        this.documentService = documentService;
    }

    @PostMapping("/upload")
    public UploadResponse uploadPdf(
            @RequestParam("file") MultipartFile file,
            Authentication authentication)
            throws IOException {

        return documentService.uploadPdf(file, authentication);
    }
}