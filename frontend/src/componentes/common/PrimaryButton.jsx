import React from "react";
import { Sparkles, Loader2 } from "lucide-react";

export default function PrimaryButton({
  loading,
  step,
  numQuestions,
  onClick,
  disabled,
  loadingMessage,
}) {
  return (
    <div>
      <button
        className="generate-btn"
        onClick={onClick}
        disabled={disabled || loading}
      >
        <Sparkles size={20} />
        Generate {numQuestions} Flashcards
      </button>
      {loading && (
        <div className="loading-overlay">
          <div className="loading-card">
            {/* <Loader2 className="animate-spin" size={48} color="#6366F1" /> */}

            <h2>{loadingMessage}</h2>

            <p>Please wait while AI processes your document.</p>

            <div className="loading-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
