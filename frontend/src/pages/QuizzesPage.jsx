import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ClipboardCheck,
  FileText,
  CalendarDays,
  ArrowRight,
  Trophy,
} from "lucide-react";

import { getQuizHistory } from "../api/quizApi";

export default function QuizzesPage() {

  const navigate = useNavigate();

  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
    loadQuizHistory();
  }, []);


  async function loadQuizHistory() {

    try {

      setLoading(true);
      setError("");

      const res = await getQuizHistory();

      setQuizzes(res.data);

    } catch (err) {

      console.error(
        "Failed to load quiz history:",
        err
      );

      setError(
        err.response?.data?.message ||
        "Failed to load quiz history."
      );

    } finally {

      setLoading(false);

    }
  }


  /* =====================================================
     LOADING
  ===================================================== */

  if (loading) {

    return (
      <div className="page">

        <section className="quizzes-page">

          <div className="quizzes-loading">

            <ClipboardCheck size={28} />

            <p>
              Loading your quiz history...
            </p>

          </div>

        </section>

      </div>
    );
  }


  /* =====================================================
     ERROR
  ===================================================== */

  if (error) {

    return (
      <div className="page content-page">

        <section className="quizzes-page">

          <div className="quizzes-error">

            <h3>
              Something went wrong
            </h3>

            <p>
              {error}
            </p>

            <button
              onClick={loadQuizHistory}
              className="quiz-retry-btn"
            >
              Try Again
            </button>

          </div>

        </section>

      </div>
    );
  }


  return (

    <div className="page content-page">

      <section className="quizzes-page">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="quizzes-page-header">

          <div className="quizzes-heading">

            {/* <div className="quizzes-heading-icon">
              <ClipboardCheck size={26} />
            </div> */}

            <div>

              <h1>
                Quizzes
              </h1>

              <p>
                Review your recent quiz performance.
              </p>

            </div>

          </div>

        </div>


        {/* =================================================
            SUMMARY
        ================================================= */}

        <div className="quizzes-summary">

          <span>
            {quizzes.length}{" "}
            {quizzes.length === 1
              ? "recent quiz"
              : "recent quizzes"}
          </span>

        </div>


        {/* =================================================
            EMPTY STATE
        ================================================= */}

        {quizzes.length === 0 ? (

          <div className="quizzes-empty">

            <div className="quizzes-empty-icon">
              <Trophy size={32} />
            </div>

            <h2>
              No quiz results yet
            </h2>

            <p>
              Complete a quiz to start tracking
              your performance.
            </p>

            <button
              className="quizzes-primary-btn"
              onClick={() =>
                navigate("/flashcards")
              }
            >
              <ClipboardCheck size={18} />
              Take a Quiz
            </button>

          </div>

        ) : (

          /* =================================================
             QUIZ LIST
          ================================================= */

          <div className="quiz-history-list">

            {quizzes.map((quiz) => {

              const scoreClass =
                quiz.score >= 80
                  ? "score-good"
                  : quiz.score >= 60
                    ? "score-average"
                    : "score-low";


              return (

                <article
                  className="quiz-history-card"
                  key={quiz.attemptId}
                >

                  {/* Document */}

                  <div className="quiz-history-document">

                    <div className="quiz-document-icon">
                      <FileText size={22} />
                    </div>

                    <div className="quiz-document-info">

                      <h2
                        title={
                          quiz.documentTitle ||
                          "Untitled Document"
                        }
                      >
                        {quiz.documentTitle ||
                          "Untitled Document"}
                      </h2>

                      <span>
                        {quiz.correctAnswers}/
                        {quiz.totalQuestions}
                        {" "}correct
                      </span>

                    </div>

                  </div>


                  {/* Date */}

                  <div className="quiz-history-date">

                    <CalendarDays size={15} />

                    <span>
                      {formatDate(
                        quiz.completedAt
                      )}
                    </span>

                  </div>


                  {/* Score */}

                  <div
                    className={`quiz-history-score ${scoreClass}`}
                  >

                    <strong>
                      {formatScore(quiz.score)}%
                    </strong>

                    <span>
                      Score
                    </span>

                  </div>


                  {/* Action */}

                  {/* <button
                    className="quiz-history-action"
                    onClick={() =>
                      navigate(
                        `/quiz/${quiz.documentId}`
                      )
                    }
                    title="Retake quiz"
                  >
                    <ArrowRight size={18} />
                  </button> */}

                </article>

              );

            })}

          </div>

        )}

      </section>

    </div>
  );
}


/* ======================================================
   DATE
====================================================== */

function formatDate(date) {

  if (!date) {
    return "";
  }

  return new Date(date).toLocaleDateString(
    undefined,
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  );
}


/* ======================================================
   SCORE
====================================================== */

function formatScore(score) {

  return Number(score)
    .toFixed(1)
    .replace(".0", "");
}