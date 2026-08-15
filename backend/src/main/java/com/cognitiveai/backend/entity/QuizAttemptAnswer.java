package com.cognitiveai.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(
        name = "quiz_attempt_answers",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_attempt_flashcard",
                        columnNames = {"attempt_id", "flashcard_id"}
                )
        }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuizAttemptAnswer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /*
     * Quiz attempt this answer belongs to.
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "attempt_id", nullable = false)
    private QuizAttempt attempt;

    /*
     * The flashcard/question being answered.
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "flashcard_id", nullable = false)
    private Flashcard flashcard;

    /*
     * What the user actually typed.
     */
    @Column(columnDefinition = "TEXT")
    private String userAnswer;

    /*
     * Gemini score: 0–10.
     */
    @Column(nullable = false)
    private int score;

    /*
     * CORRECT / PARTIAL / INCORRECT
     */
    @Column(nullable = false)
    private String status;

    /*
     * AI feedback.
     */
    @Column(columnDefinition = "TEXT")
    private String feedback;

    @Column(nullable = false)
    private LocalDateTime createdAt;
}