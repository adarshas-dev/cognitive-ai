import React from "react";

export default function QuestionSlider({
  numQuestions,
  setNumQuestions,
}) {
  return (
    <div className="questionNumber-card">

      <div className="questionNumber-title">
        Number of Questions
      </div>

      <input
        className="modern-slider"
        type="range"
        min="3"
        max="15"
        value={numQuestions}
        onChange={(e) => setNumQuestions(parseInt(e.target.value))}
      />

      <div className="slider-value">
        {numQuestions}
      </div>

    </div>
  );
}