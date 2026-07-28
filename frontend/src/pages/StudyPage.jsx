import React, { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Layers3, RotateCw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ProgressBar from "../componentes/ProgressBar";

import { fetchFlashcardsCached } from "../utils/cache";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8080/api";

export default function StudyPage({ documentId }) {
  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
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
        setFlipped(false);
        setShowHint(false);
        setUserAnswer("");
        setFeedback(null);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load flashcards.");
        setLoading(false);
      });
  }, [documentId, navigate]);

  if (loading) {
    return (
      <div className="glass" style={{ padding: "2rem", textAlign: "center" }}>
        Loading flashcards...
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
        No flashcards generated yet. Go back to upload.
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

  const nextCard = () => {
    setFlipped(false);
    setShowHint(false);
    setUserAnswer("");
    setFeedback(null);
    setTimeout(
      () => setCurrentIndex((prev) => (prev + 1) % flashcards.length),
      300,
    );
  };

  const prevCard = () => {
    setFlipped(false);
    setShowHint(false);
    setUserAnswer("");
    setFeedback(null);
    setTimeout(
      () =>
        setCurrentIndex((prev) =>
          prev === 0 ? flashcards.length - 1 : prev - 1,
        ),
      300,
    );
  };

  const checkAnswer = async () => {
    if (!userAnswer.trim()) return;

    setEvaluating(true);
    setFeedback("Evaluating with AI...");

    try {
      const res = await fetch(`${API_URL}/evaluate/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          flashcard_id: card.id,
          user_answer: userAnswer,
        }),
      });

      if (!res.ok) throw new Error("Failed to evaluate");

      const data = await res.json();
      if (data.status === "correct" || data.is_correct === true) {
        setFeedback("Correct! 🎉");
      } else if (data.status === "partial") {
        setFeedback("Partially Correct! You're on the right track.");
      } else {
        setFeedback("Incorrect. Try again or check the answer.");
      }
    } catch (err) {
      console.error(err);
      setFeedback("Error evaluating answer. Please check manually.");
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <div className="page">
      <div
        className="animate-fade-in"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
        }}
      >
        <div className="study-header">
          <div className="study-icon">
            <Layers3 size={34} />
          </div>

          <div>
            <h1>Study Mode</h1>
            <p>Master your flashcards one by one</p>
          </div>
        </div>

        <ProgressBar current={currentIndex} total={flashcards.length} />

        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            marginBottom: "2rem",
          }}
        >
          <div
            className={`flashcard-container ${flipped ? "is-flipped" : ""}`}
            onClick={() => setFlipped(!flipped)}
            style={{ margin: 0, width: "100%" }}
          >
            <div className="flashcard-inner">
              <div className="flashcard-face flashcard-front">
                <div className="card-top">
                  <span className="card-badge">📘 QUESTION</span>
                </div>

                <div className="card-content">
                  <h2 className="card-title">{card.question}</h2>
                </div>

                <div className="card-bottom">
                  {card.hint && !showHint && (
                    <button
                      className="hint-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowHint(true);
                      }}
                    >
                      💡 Show Hint
                    </button>
                  )}

                  {showHint && (
                    <div
                      className="hint-box"
                      onClick={(e) => e.stopPropagation()}
                    >
                      💡 {card.hint}
                    </div>
                  )}

                  <p className="flip-text">Click anywhere to reveal answer</p>
                </div>
              </div>

              <div className="flashcard-face flashcard-back">
                <div className="card-top">
                  <span className="card-badge answer">✅ ANSWER</span>
                </div>

                <div className="card-content">
                  <h2 className="card-title">{card.correct_answer}</h2>
                </div>

                <div className="card-bottom">
                  <p className="flip-text">Click anywhere to go back</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}

        <div className="card-navigation">
          <button
            className="nav-button"
            onClick={prevCard}
            disabled={currentIndex === 0}
          >
            <ArrowLeft size={18} />
            Previous
          </button>

          <button
            className="nav-button primary"
            onClick={() => setFlipped(!flipped)}
          >
            <RotateCw size={18} />
            Flip Card
          </button>

          <button
            className="nav-button"
            onClick={nextCard}
            disabled={currentIndex === flashcards.length - 1}
          >
            Next
            <ArrowRight size={18} />
          </button>
        </div>

        <div
          className="glass"
          style={{
            width: "100%",
            maxWidth: "650px",
            padding: "1.5rem",
            textAlign: "center",
          }}
        >
          <div style={{ marginBottom: "1rem" }}>
            <input
              className="answer-input"
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Type your answer to test yourself..."
              style={{
                width: "100%",
                padding: "1rem",
                marginBottom: "1rem",
                fontSize: "1.1rem",
              }}
            />
            <button
              className="btn btn-primary check-btn"
              onClick={checkAnswer}
              style={{ width: "100%" }}
              disabled={evaluating}
            >
              {evaluating ? "Evaluating..." : "Check Answer"}
            </button>
          </div>

          {feedback && (
            <div
              className={`animate-fade-in feedback-box ${feedback.includes("Partially") ? "feedback-partial" : feedback.includes("Correct") ? "feedback-success" : "feedback-error"}`}
            >
              <span>{feedback}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
