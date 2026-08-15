import React, { useEffect, useState } from "react";
import { BrainCircuit } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import ProgressBar from "../componentes/flashcard/ProgressBar";
import { getFlashcards } from "../api/flashcardApi";
import { startQuiz, evaluateAnswer } from "../api/quizApi";
import QuizResult from "../componentes/quiz/QuizResult";

export default function QuizPage() {
  const { documentId } = useParams();
  const navigate = useNavigate();

  const [flashcards, setFlashcards] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  /*
   * --------------------------------------------------
   * QUIZ ATTEMPT
   * --------------------------------------------------
   */

  const [attemptId, setAttemptId] = useState(null);

  /*
   * --------------------------------------------------
   * CURRENT QUESTION
   * --------------------------------------------------
   */

  const [currentIndex, setCurrentIndex] = useState(0);

  const [userAnswer, setUserAnswer] = useState("");

  const [isSubmitted, setIsSubmitted] = useState(false);

  const [answerStatus, setAnswerStatus] = useState("");

  const [score, setScore] = useState(0);

  const [feedback, setFeedback] = useState("");

  const [evaluating, setEvaluating] = useState(false);

  /*
   * --------------------------------------------------
   * RESULT DATA
   * --------------------------------------------------
   */

  const [userAnswers, setUserAnswers] = useState([]);

  const [evaluationResults, setEvaluationResults] = useState([]);

  /*
   * ==================================================
   * LOAD QUIZ
   * ==================================================
   */

  useEffect(() => {
    if (!documentId) {
      navigate("/documents");

      return;
    }

    loadQuiz();
  }, [documentId]);

  /*
   * ==================================================
   * START QUIZ + LOAD FLASHCARDS
   * ==================================================
   */

  const loadQuiz = async () => {
    try {
      setLoading(true);

      setError("");

      /*
       * First create a secure quiz attempt.
       */

      const attemptResponse = await startQuiz(documentId);

      const newAttemptId = attemptResponse.data.attemptId;

      setAttemptId(newAttemptId);

      /*
       * Then load the flashcards.
       */

      const flashcardResponse = await getFlashcards(documentId);

      setFlashcards(flashcardResponse.data);

      setCurrentIndex(0);

      setScore(0);

      setUserAnswers([]);

      setEvaluationResults([]);
    } catch (err) {
      console.error(err);

      setError(err.response?.data?.message || "Failed to start quiz.");
    } finally {
      setLoading(false);
    }
  };

  /*
   * ==================================================
   * RESET QUESTION STATE
   * ==================================================
   */

  useEffect(() => {
    setUserAnswer("");

    setIsSubmitted(false);

    setAnswerStatus("");

    setFeedback("");
  }, [currentIndex]);

  /*
   * ==================================================
   * LOADING
   * ==================================================
   */

  if (loading) {
    return (
      <div
        className="glass"
        style={{
          padding: "2rem",
          textAlign: "center",
        }}
      >
        Loading quiz...
      </div>
    );
  }

  /*
   * ==================================================
   * ERROR
   * ==================================================
   */

  if (error) {
    return <div className="glass error-message">⚠️ {error}</div>;
  }

  /*
   * ==================================================
   * NO FLASHCARDS
   * ==================================================
   */

  if (flashcards.length === 0) {
    return (
      <div
        className="glass"
        style={{
          padding: "2rem",
          textAlign: "center",
        }}
      >
        No flashcards available.
      </div>
    );
  }

  /*
   * ==================================================
   * QUIZ FINISHED
   * ==================================================
   */

  if (currentIndex >= flashcards.length) {
    return (
      <QuizResult
        score={score}
        total={flashcards.length}
        flashcards={flashcards}
        userAnswers={userAnswers}
        evaluationResults={evaluationResults}
        onRestart={() => {
          /*
           * IMPORTANT:
           * Start a NEW attempt instead
           * of reusing the completed one.
           */

          loadQuiz();
        }}
        onReview={() => navigate(`/study/${documentId}`)}
        onExit={() => navigate("/documents")}
      />
    );
  }

  const card = flashcards[currentIndex];

  /*
   * ==================================================
   * SUBMIT ANSWER
   * ==================================================
   */

  const handleSubmit = async () => {
    /*
     * Basic frontend protection.
     *
     * Backend performs the real validation.
     */

    if (!userAnswer.trim() || isSubmitted || evaluating || !attemptId) {
      return;
    }

    /*
     * Freeze current values.
     */

    const currentCard = flashcards[currentIndex];

    const answer = userAnswer.trim();

    try {
      setEvaluating(true);

      /*
       * Send attemptId to backend.
       */

      const res = await evaluateAnswer({
        attemptId: attemptId,

        flashcardId: currentCard.id,

        userAnswer: answer,
      });

      const result = res.data;

      /*
       * ------------------------------------------------
       * UPDATE UI
       * ------------------------------------------------
       */

      setIsSubmitted(true);

      setAnswerStatus(result.status.toLowerCase());

      setFeedback(result.feedback);

      /*
       * ------------------------------------------------
       * SAVE USER ANSWER
       * ------------------------------------------------
       */

      setUserAnswers((prev) => {
        const updated = [...prev];

        updated[currentIndex] = answer;

        return updated;
      });

      /*
       * ------------------------------------------------
       * SAVE EVALUATION
       * ------------------------------------------------
       */

      setEvaluationResults((prev) => {
        const updated = [...prev];

        updated[currentIndex] = {
          status: result.status.toUpperCase(),

          score: result.score,

          feedback: result.feedback,

          correctAnswer: result.correctAnswer || currentCard.answer,
        };

        return updated;
      });

      /*
       * ------------------------------------------------
       * LOCAL SCORE
       * ------------------------------------------------
       *
       * This is only for displaying the
       * immediate QuizResult.
       *
       * The backend is the authoritative
       * source for stored statistics.
       */

      if (result.score >= 7) {
        setScore((prev) => prev + 1);
      }

      /*
       * Move to next question.
       */

      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 3000);
    } catch (err) {
      console.error(err);

      alert(err.response?.data?.message || "Failed to evaluate answer.");
    } finally {
      setEvaluating(false);
    }
  };

  /*
   * ==================================================
   * UI
   * ==================================================
   */

  return (
    <div className="page">
      <div className="quiz-container content-page">
        {/* ============================================
            HEADER
        ============================================ */}

        <div className="study-header">
          <div className="study-icon">
            <BrainCircuit size={34} />
          </div>

          <div>
            <h1>Quiz Mode</h1>

            <p>Test your knowledge</p>
          </div>
        </div>

        {/* ============================================
            PROGRESS
        ============================================ */}

        <ProgressBar current={currentIndex + 1} total={flashcards.length} />

        {/* ============================================
            QUESTION
        ============================================ */}

        <div className="quiz-card">
          <div className="card-badge">QUESTION</div>

          <h2 className="card-title">{card.question}</h2>
        </div>

        {/* ============================================
            ANSWER
        ============================================ */}

        <div className="quiz-answer-box">
          <input
            className="quiz-input"
            type="text"
            placeholder="Type your answer..."
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            disabled={isSubmitted || evaluating}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !isSubmitted && !evaluating) {
                handleSubmit();
              }
            }}
          />

          {/* ==========================================
              SUBMIT
          ========================================== */}

          {!isSubmitted && (
            <button
              className="quiz-submit-btn"
              onClick={handleSubmit}
              disabled={evaluating || !userAnswer.trim()}
            >
              {evaluating ? "Checking your answer..." : "Submit Answer"}
            </button>
          )}

          {/* ==========================================
              FEEDBACK
          ========================================== */}

          {isSubmitted && (
            <div
              className={`
                feedback-card
                ${
                  answerStatus === "correct"
                    ? "feedback-success"
                    : answerStatus === "partial"
                      ? "feedback-partial"
                      : "feedback-error"
                }
              `}
            >
              <h3>
                {answerStatus === "correct"
                  ? "🎉 Correct!"
                  : answerStatus === "partial"
                    ? "Partially Correct"
                    : "Incorrect"}
              </h3>

              <p className="feedback-text">{feedback}</p>

              <p className="correct-answer-label">Correct Answer</p>

              <p className="correct-answer">{card.answer}</p>

              <span className="next-question-text">
                Next question loading...
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
