package com.cognitiveai.backend.controller;

import com.cognitiveai.backend.dto.DocumentResponse;
import com.cognitiveai.backend.dto.UploadResponse;
import com.cognitiveai.backend.service.DocumentService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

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
            @RequestParam("count") int count,
            @RequestParam("difficulty") String difficulty,
            Authentication authentication)
            throws IOException {

        return documentService.uploadPdf(file, count, difficulty, authentication);
    }

    @GetMapping("/my")
    public List<DocumentResponse> getMyDocuments(
            Authentication authentication) {

        return documentService.getMyDocuments(authentication);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDocument(
            @PathVariable Long id,
            Authentication authentication) {

        documentService.deleteDocument(id, authentication);

        return ResponseEntity.noContent().build();
    }
}