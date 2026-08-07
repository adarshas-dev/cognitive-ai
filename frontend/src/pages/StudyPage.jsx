import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Layers3, RotateCw } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import ProgressBar from "../componentes/flashcard/ProgressBar";
import { getFlashcards } from "../api/flashcardApi";

export default function StudyPage() {
  const { documentId } = useParams();
  const navigate = useNavigate();

  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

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
      setFlipped(false);
    } catch (err) {
      console.error(err);
      setError("Failed to load flashcards.");
    } finally {
      setLoading(false);
    }
  };

  const nextCard = () => {
    setFlipped(false);

    setCurrentIndex((prev) =>
      prev < flashcards.length - 1 ? prev + 1 : prev
    );
  };

  const previousCard = () => {
    setFlipped(false);

    setCurrentIndex((prev) =>
      prev > 0 ? prev - 1 : prev
    );
  };

  if (loading) {
    return (
      <div
        className="glass"
        style={{ padding: "2rem", textAlign: "center" }}
      >
        Loading flashcards...
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass error-message">
        ⚠️ {error}
      </div>
    );
  }

  if (flashcards.length === 0) {
    return (
      <div
        className="glass"
        style={{ padding: "2rem", textAlign: "center" }}
      >
        No flashcards available.
      </div>
    );
  }

  const card = flashcards[currentIndex];

  return (
    <div className="page">

      <div className="study-page">

        <div className="study-header">

          <div className="study-icon">
            <Layers3 size={34} />
          </div>

          <div>
            <h1>Study Mode</h1>
            <p>Master your flashcards one by one</p>
          </div>

        </div>

        <ProgressBar
          current={currentIndex + 1}
          total={flashcards.length}
        />

        <div className="flashcard-wrapper">

          <div
            className={`flashcard-container ${
              flipped ? "is-flipped" : ""
            }`}
            onClick={() => setFlipped(!flipped)}
          >

            <div className="flashcard-inner">

              <div className="flashcard-face flashcard-front">

                <div className="card-top">
                  <span className="card-badge">
                    📘 QUESTION
                  </span>
                </div>

                <div className="card-content">
                  <h2 className="card-title">
                    {card.question}
                  </h2>
                </div>

                <div className="card-bottom">
                  <p className="flip-text">
                    Click anywhere to reveal the answer
                  </p>
                </div>

              </div>

              <div className="flashcard-face flashcard-back">

                <div className="card-top">
                  <span className="card-badge answer">
                    ✅ ANSWER
                  </span>
                </div>

                <div className="card-content">
                  <h2 className="card-title">
                    {card.answer}
                  </h2>
                </div>

                <div className="card-bottom">
                  <p className="flip-text">
                    Click anywhere to go back
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

        <div className="card-navigation">

          <button
            className="nav-button"
            onClick={previousCard}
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

      </div>

    </div>
  );
}