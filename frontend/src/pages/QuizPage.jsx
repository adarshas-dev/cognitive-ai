import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BrainCircuit } from "lucide-react";
import ProgressBar from "../componentes/ProgressBar";

import { fetchFlashcardsCached } from "../utils/cache";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8080/api";

function shuffleArray(array) {
  let shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function QuizPage({ documentId }) {
  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [answerStatus, setAnswerStatus] = useState(null);
  const [score, setScore] = useState(0);
  const [startTime, setStartTime] = useState(Date.now());
  const [evaluating, setEvaluating] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!documentId) {
      navigate("/");
      return;
    }

    setLoading(true);
    fetchFlashcardsCached(API_URL, documentId)
      .then((cards) => {
        setFlashcards(cards);
        setCurrentIndex(0);
        setScore(0);
        setIsSubmitted(false);
        setUserAnswer("");
        setStartTime(Date.now());
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load quiz.");
        setLoading(false);
      });
  }, [documentId, navigate]);

  useEffect(() => {
    if (flashcards.length > 0 && currentIndex < flashcards.length) {
      setUserAnswer("");
      setIsSubmitted(false);
      setAnswerStatus(null);
      setShowHint(false);
      setStartTime(Date.now());
    }
  }, [currentIndex, flashcards]);

  if (loading) {
    return (
      <div className="glass" style={{ padding: "2rem", textAlign: "center" }}>
        Loading quiz...
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="glass animate-fade-in"
        style={{
          padding: window.innerWidth <= 768 ? "2rem 1rem" : "3rem 4rem",
          textAlign: "center",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "1.5rem 2rem",
            background: "rgba(60, 10, 10, 0.6)",
            borderLeft: "4px solid #ffb3b3",
            borderRadius: "4px",
            color: "#ffb3b3",
            fontWeight: "bold",
            textAlign: "left",
            textShadow: "0 1px 2px rgba(0,0,0,0.5)",
            fontSize: "1.2rem",
          }}
        >
          ⚠️ {error}
        </div>
      </div>
    );
  }

  if (flashcards.length === 0) {
    return (
      <div className="glass" style={{ padding: "2rem", textAlign: "center" }}>
        No flashcards available to quiz. Please upload a document first.
      </div>
    );
  }

  if (currentIndex >= flashcards.length) {
    return (
      <div className="quiz-result animate-fade-in">
        <div className="result-icon">🏆</div>

        <h1>Quiz Complete!</h1>

        <p className="result-score">You scored</p>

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

  if (!card) {
    return (
      <div className="glass" style={{ padding: "2rem", textAlign: "center" }}>
        Loading flashcard...
      </div>
    );
  }

  const handleSubmit = async () => {
    if (isSubmitted || !userAnswer.trim() || evaluating) return;

    setEvaluating(true);

    try {
      const res = await fetch(`${API_URL}/evaluate/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          flashcard_id: card.id,
          user_answer: userAnswer,
        }),
      });

      let isCorrect = false;
      let statusStr = "incorrect";
      if (res.ok) {
        const data = await res.json();
        isCorrect = data.is_correct;
        statusStr = data.status || (isCorrect ? "correct" : "incorrect");
      } else {
        console.error(
          "Failed to evaluate with AI, falling back to local match",
        );
        isCorrect =
          (card.correct_answer
            .toLowerCase()
            .includes(userAnswer.toLowerCase()) &&
            userAnswer.trim().length > 2) ||
          userAnswer.toLowerCase().includes(card.correct_answer.toLowerCase());
        statusStr = isCorrect ? "correct" : "incorrect";
      }

      setIsSubmitted(true);
      setAnswerStatus(statusStr);
      if (isCorrect) setScore((s) => s + 1);

      const timeTaken = (Date.now() - startTime) / 1000;

      await fetch(`${API_URL}/attempt/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          flashcard: card.id,
          selected_answer: userAnswer,
          is_correct: isCorrect,
          time_taken: timeTaken,
        }),
      });
    } catch (err) {
      console.error(err);
    } finally {
      setEvaluating(false);
      const waitTime = parseInt(
        import.meta.env.VITE_QUIZ_WAIT_TIME_MS || "4000",
        10,
      );
      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, waitTime);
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
            <p>Test your understanding with AI evaluation</p>
          </div>
        </div>

        <ProgressBar current={currentIndex} total={flashcards.length} />

        <div className="quiz-card">
          <div className="card-badge">QUESTION</div>

          <h2 className="card-title">{card.question}</h2>

          {!isSubmitted && card.hint && (
            <>
              {!showHint ? (
                <button className="hint-btn" onClick={() => setShowHint(true)}>
                  💡 Show Hint
                </button>
              ) : (
                <div className="hint-box">💡 {card.hint}</div>
              )}
            </>
          )}
        </div>

        <div className="quiz-answer-box">
          <input
            className="quiz-input"
            type="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            disabled={isSubmitted}
            placeholder="Type your answer here..."
          />

          {!isSubmitted && (
            <button
              className="quiz-submit-btn"
              onClick={handleSubmit}
              disabled={isSubmitted || evaluating}
              style={{
                width: "100%",
                padding: "1.2rem",
                fontSize: "1.2rem",
              }}
            >
              {evaluating ? "Evaluating..." : "Submit Answer"}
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

              <p className="correct-answer-label">Correct Answer</p>

              <p className="correct-answer">{card.correct_answer}</p>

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
