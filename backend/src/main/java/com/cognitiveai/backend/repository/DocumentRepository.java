package com.cognitiveai.backend.repository;

import com.cognitiveai.backend.entity.Document;
import com.cognitiveai.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DocumentRepository extends JpaRepository<Document, Long> {

    List<Document> findByUser(User user);
    List<Document> findByUserIdOrderByUploadedAtDesc(Long userId);
    long countByUserId(Long userId);

}