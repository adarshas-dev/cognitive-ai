package com.cognitiveai.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "quiz_attempts")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuizAttempt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /*
     * The user who started this quiz.
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    /*
     * The document from which the quiz was generated.
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "document_id", nullable = false)
    private Document document;

    /*
     * Number of questions in this quiz.
     */
    @Column(nullable = false)
    private int totalQuestions;

    /*
     * Number of answers that reached the
     * "correct" threshold.
     */
    @Column(nullable = false)
    private int correctAnswers;

    /*
     * Final percentage.
     *
     * Example:
     * 4 correct out of 5 = 80.0
     */
    @Column(nullable = false)
    private double score;

    /*
     * Whether the quiz has been completed.
     */
    @Column(nullable = false)
    @Builder.Default
    private boolean completed = false;

    @Column(nullable = false)
    private LocalDateTime startedAt;

    private LocalDateTime completedAt;

    /*
     * Individual question evaluations.
     */
    @OneToMany(
            mappedBy = "attempt",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @Builder.Default
    private List<QuizAttemptAnswer> answers = new ArrayList<>();
}