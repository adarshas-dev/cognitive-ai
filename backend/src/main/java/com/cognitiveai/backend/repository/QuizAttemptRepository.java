package com.cognitiveai.backend.repository;

import com.cognitiveai.backend.entity.QuizAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface QuizAttemptRepository
        extends JpaRepository<QuizAttempt, Long> {

    Optional<QuizAttempt> findByIdAndUserId(
            Long attemptId,
            Long userId
    );

    long countByUserIdAndCompletedTrue(Long userId);

    List<QuizAttempt> findTop3ByUserIdAndCompletedTrueOrderByCompletedAtDesc(
            Long userId
    );

    List<QuizAttempt> findByUserIdAndCompletedTrueOrderByCompletedAtDesc(
            Long userId
    );

    @Query("""
        SELECT AVG(q.score)
        FROM QuizAttempt q
        WHERE q.user.id = :userId
        AND q.completed = true
    """)
    Optional<Double> findAverageScoreByUserIdAndCompletedTrue(
            @Param("userId") Long userId
    );
}