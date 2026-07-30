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

    public DocumentService(DocumentRepository documentRepository,
                           UserRepository userRepository,
                           PdfUtil pdfUtil) {

        this.documentRepository = documentRepository;
        this.userRepository = userRepository;
        this.pdfUtil = pdfUtil;
    }

    public UploadResponse uploadPdf(
            MultipartFile file,
            Authentication authentication) throws IOException {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow();

        String extractedText = pdfUtil.extractText(file.getBytes());

        Document document = Document.builder()
                .originalFileName(file.getOriginalFilename())
                .uploadedAt(LocalDateTime.now())
                .extractedText(extractedText)
                .user(user)
                .build();

        documentRepository.save(document);

        return new UploadResponse(
                document.getId(),
                document.getOriginalFileName(),
                "PDF uploaded successfully"
        );
    }
}