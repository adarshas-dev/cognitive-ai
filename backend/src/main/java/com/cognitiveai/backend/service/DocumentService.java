package com.cognitiveai.backend.service;

import com.cognitiveai.backend.dto.UploadResponse;
import com.cognitiveai.backend.entity.Document;
import com.cognitiveai.backend.entity.User;
import com.cognitiveai.backend.repository.DocumentRepository;
import com.cognitiveai.backend.repository.UserRepository;
import com.cognitiveai.backend.util.PdfUtil;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;

@Service
public class DocumentService {

    private final DocumentRepository documentRepository;
    private final UserRepository userRepository;
    private final PdfUtil pdfUtil;
    private final GeminiService geminiService;
    private final FlashcardService flashcardService;

    public DocumentService(DocumentRepository documentRepository,
                           UserRepository userRepository,
                           PdfUtil pdfUtil, GeminiService geminiService, FlashcardService flashcardService) {

        this.documentRepository = documentRepository;
        this.userRepository = userRepository;
        this.pdfUtil = pdfUtil;
        this.geminiService = geminiService;
        this.flashcardService = flashcardService;
    }

    public UploadResponse uploadPdf(
            MultipartFile file,
            Authentication authentication) throws IOException {

        if (file.isEmpty()) {
            throw new IllegalArgumentException("Please upload a PDF file.");
        }

        if (!"application/pdf".equals(file.getContentType())) {
            throw new IllegalArgumentException("Only PDF files are allowed.");
        }

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow();

        String extractedText = pdfUtil.extractText(file.getBytes());

        Document document = Document.builder()
                .fileName(file.getOriginalFilename())
                .uploadedAt(LocalDateTime.now())
                .extractedText(extractedText)
                .user(user)
                .build();

        documentRepository.save(document);

        String textForAi = extractedText.length() > 15000
                ? extractedText.substring(0, 15000)
                : extractedText;

        String response = geminiService.generateFlashcards(textForAi);

        flashcardService.saveFlashcards(response, document);

        return new UploadResponse(
                document.getId(),
                document.getFileName(),
                "PDF uploaded successfully"
        );
    }
}