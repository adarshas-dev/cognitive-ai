import React, { useEffect, useState } from "react";
import { BrainCircuit } from "lucide-react";
import { data, useNavigate, useParams } from "react-router-dom";

import ProgressBar from "../componentes/flashcard/ProgressBar";
import { getFlashcards } from "../api/flashcardApi";
import { evaluateAnswer } from "../api/quizApi";
import QuizResult from "../componentes/quiz/QuizResult";

export default function QuizPage() {
  const { documentId } = useParams();
  const navigate = useNavigate();

  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [answerStatus, setAnswerStatus] = useState("");
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [evaluating, setEvaluating] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [evaluationResults, setEvaluationResults] = useState([]);

  useEffect(() => {
    if (!documentId) {
      navigate("/documents");
      return;
    }

    loadFlashcards();
  }, [documentId]);

  const loadFlashcards = async () => {
    try {
      setLoading(true);

      const res = await getFlashcards(documentId);

      setFlashcards(res.data);
      setCurrentIndex(0);
      setScore(0);
    } catch (err) {
      console.error(err);
      setError("Failed to load quiz.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setUserAnswer("");
    setIsSubmitted(false);
    setAnswerStatus("");
    setFeedback("");
  }, [currentIndex]);

  if (loading) {
    return (
      <div className="glass" style={{ padding: "2rem", textAlign: "center" }}>
        Loading quiz...
      </div>
    );
  }

  if (error) {
    return <div className="glass error-message">⚠️ {error}</div>;
  }

  if (flashcards.length === 0) {
    return (
      <div className="glass" style={{ padding: "2rem", textAlign: "center" }}>
        No flashcards available.
      </div>
    );
  }

  if (currentIndex >= flashcards.length) {
    return (
      <QuizResult
        score={score}
        total={flashcards.length}
        flashcards={flashcards}
        userAnswers={userAnswers}
        evaluationResults={evaluationResults}
        onRestart={() => {
          setCurrentIndex(0);
          setScore(0);
          setUserAnswers([]);
          setEvaluationResults([]);
        }}
        onReview={() => navigate(`/study/${documentId}`)}
        onExit={() => navigate("/documents")}
      />
    );
  }

  const card = flashcards[currentIndex];

  const handleSubmit = async () => {
    if (!userAnswer.trim() || isSubmitted || evaluating) return;

    const currentCard = flashcards[currentIndex]; // ✅ freeze card
    const answer = userAnswer; // ✅ freeze answer

    try {
      setEvaluating(true);

      const res = await evaluateAnswer({
        flashcardId: currentCard.id,
        userAnswer: answer,
      });

      const data = res.data;

      setIsSubmitted(true);
      setAnswerStatus(data.status.toLowerCase());
      setFeedback(data.feedback);

      // store answer
      setUserAnswers((prev) => {
        const updated = [...prev];
        updated[currentIndex] = answer;
        return updated;
      });

      //store ai evaluation
      setEvaluationResults((prev) => {
        const updated = [...prev];

        updated[currentIndex] = {
          status: data.status.toUpperCase(),
          score: data.score,
          feedback: data.feedback,
          correctAnswer: data.correctAnswer || currentCard.answer,
        };

        return updated;
      });

      if (data.score >= 7) {
        setScore((prev) => prev + 1);
      }

      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 3000);
    } catch (err) {
      console.error(err);
      alert("Failed to evaluate answer.");
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <div className="page">
      <div className="quiz-container">
        <div className="study-header">
          <div className="study-icon">
            <BrainCircuit size={34} />
          </div>

          <div>
            <h1>Quiz Mode</h1>
            <p>Test your knowledge</p>
          </div>
        </div>

        <ProgressBar current={currentIndex + 1} total={flashcards.length} />

        <div className="quiz-card">
          <div className="card-badge">QUESTION</div>

          <h2 className="card-title">{card.question}</h2>
        </div>

        <div className="quiz-answer-box">
          <input
            className="quiz-input"
            type="text"
            placeholder="Type your answer..."
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            disabled={isSubmitted}
          />

          {!isSubmitted && (
            <button
              className="quiz-submit-btn"
              onClick={handleSubmit}
              disabled={evaluating}
            >
              {evaluating ? "Checking your answer..." : "Submit Answer"}
            </button>
          )}

          {isSubmitted && (
            <div
              className={`feedback-card ${
                answerStatus === "correct"
                  ? "feedback-success"
                  : answerStatus === "partial"
                    ? "feedback-partial"
                    : "feedback-error"
              }`}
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
