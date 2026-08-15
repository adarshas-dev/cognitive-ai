package com.cognitiveai.backend.service;

import com.cognitiveai.backend.dto.DocumentResponse;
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
import java.util.List;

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
            int count,
            String difficulty,
            Authentication authentication) throws IOException {

        if (count < 1 || count > 15) {
            throw new IllegalArgumentException(
                    "Flashcard count must be between 1 and 15.");
        }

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

        String response = geminiService.generateFlashcards(
                textForAi,
                count,
                difficulty
        );
        response = cleanJsonArray(response);

        int flashcardCount = flashcardService.saveFlashcards(response, document);

        return new UploadResponse(
                document.getId(),
                document.getFileName(),
                flashcardCount,
                "PDF uploaded successfully"
        );
    }

    public List<DocumentResponse> getMyDocuments(Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow();

        return documentRepository
                .findByUserIdOrderByUploadedAtDesc(user.getId())
                .stream()
                .map(document -> new DocumentResponse(
                        document.getId(),
                        document.getFileName(),
                        document.getUploadedAt()
                ))
                .toList();
    }

    public void deleteDocument(
            Long documentId,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found."));

        Document document = documentRepository.findById(documentId)
                .orElseThrow(() ->
                        new RuntimeException("Document not found."));

        if (!document.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You are not authorized to delete this document.");
        }

        documentRepository.delete(document);
    }

    private String cleanJsonArray(String response) {

        if (response == null) return "[]";

        response = response.replaceAll("```json", "");
        response = response.replaceAll("```", "");

        int firstBracket = response.indexOf("[");
        int lastBracket = response.lastIndexOf("]");

        if (firstBracket != -1 && lastBracket != -1) {
            response = response.substring(firstBracket, lastBracket + 1);
        }

        return response.trim();
    }
}