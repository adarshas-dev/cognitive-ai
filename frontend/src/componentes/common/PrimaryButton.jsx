import React from "react";
import { Sparkles } from "lucide-react";

export default function PrimaryButton({
  loading,
  numQuestions,
  onClick,
  disabled,
}) {
  return (
    <button
      className="generate-btn"
      onClick={onClick}
      disabled={disabled || loading}
    >
      <Sparkles size={20} />
      Generate {numQuestions} Flashcards
    </button>
  );
}