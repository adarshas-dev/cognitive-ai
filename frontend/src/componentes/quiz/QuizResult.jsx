import React from "react";

export default function QuizResult({
  score,
  total,
  flashcards,
  userAnswers,
  evaluationResults,
  onRestart,
  onReview,
  onExit,
}) {
  const percentage = Math.round((score / total) * 100);

  let message = "";

  if (score === total) {
    message = "Perfect! You're a master 🔥";
  } else if (score >= total * 0.7) {
    message = "Great job! Keep it up 💪";
  } else if (score >= total * 0.4) {
    message = "Not bad, but needs revision 📘";
  } else {
    message = "You should review this topic again ⚠️";
  }

  return (
    <div className="quiz-result glass">

      <div className="result-icon">🏆</div>

      <h1>Quiz Complete!</h1>

      <p className="result-message">
        {message}
      </p>


      {/* SCORE */}
      <div className="result-score">
        <h2>
          {score} / {total}
        </h2>

        <p>{percentage}%</p>
      </div>


      {/* REVIEW SECTION */}
      <div className="result-review">

        <h3>Review Answers</h3>


        {flashcards.map((card, index) => {

          const userAns = userAnswers[index] || "";

          const evaluation = evaluationResults?.[index];


          /*
           * Use the AI evaluation result.
           *
           * CORRECT  → correct
           * PARTIAL  → partial
           * INCORRECT → wrong
           */

          const status =
            evaluation?.status?.toUpperCase() || "INCORRECT";


          let resultClass = "wrong";

          if (status === "CORRECT") {
            resultClass = "correct";
          } else if (status === "PARTIAL") {
            resultClass = "partial";
          }


          return (
            <div
              key={card.id}
              className={`review-item ${resultClass}`}
            >

              <p className="review-question">
                <b>Q:</b> {card.question}
              </p>


              <p>
                <b>Your Answer:</b>{" "}
                {userAns || "—"}
              </p>


              <p>
                <b>Correct Answer:</b>{" "}
                {evaluation?.correctAnswer || card.answer}
              </p>

            </div>
          );
        })}

      </div>


      {/* ACTIONS */}
      <div className="result-actions">

        <button
          className="btn btn-primary"
          onClick={onRestart}
        >
          Restart Quiz
        </button>


        <button
          className="btn"
          onClick={onReview}
        >
          Review Flashcards
        </button>


        <button
          className="btn"
          onClick={onExit}
        >
          Back
        </button>

      </div>

    </div>
  );
}