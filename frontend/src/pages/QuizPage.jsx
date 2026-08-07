import React, { useEffect, useState } from "react";
import { BrainCircuit } from "lucide-react";
import { data, useNavigate, useParams } from "react-router-dom";

import ProgressBar from "../componentes/flashcard/ProgressBar";
import { getFlashcards } from "../api/flashcardApi";
import { evaluateAnswer } from "../api/quizApi";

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
      <div className="quiz-result animate-fade-in">
        <div className="result-icon">🏆</div>

        <h1>Quiz Complete!</h1>

        <p className="result-score">Your Score</p>

        <h2>
          {score} / {flashcards.length}
        </h2>

        <button
          className="btn btn-primary"
          onClick={() => {
            setCurrentIndex(0);
            setScore(0);
          }}
        >
          Restart Quiz
        </button>
      </div>
    );
  }

  const card = flashcards[currentIndex];

  const handleSubmit = async () => {
    if (!userAnswer.trim() || isSubmitted) return;

    try {
      setEvaluating(true);

      const res = await evaluateAnswer({
        flashcardId: card.id,
        userAnswer,
      });

      const data = res.data;

      setIsSubmitted(true);
      setAnswerStatus(data.status.toLowerCase());
      setFeedback(data.feedback);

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

        <ProgressBar current={currentIndex} total={flashcards.length} />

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
            <button className="quiz-submit-btn" onClick={handleSubmit}>
              Submit Answer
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
                    ? "🟡 Partially Correct"
                    : "❌ Incorrect"}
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
