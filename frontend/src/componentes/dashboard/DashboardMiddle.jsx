import { BarChart3 } from "lucide-react";

export default function DashboardMiddle({
  stats,
  loading,
}) {

  const averageScore =
    stats?.averageScore ?? 0;

  const quizzesTaken =
    stats?.quizzesTaken ?? 0;

  const flashcards =
    stats?.flashcards ?? 0;

  const recentQuizzes =
    stats?.recentQuizzes ?? [];


  return (

    <section className="dashboard-middle">

      {/* ==========================================
          LEARNING PROGRESS
      ========================================== */}

      <div className="dashboard-panel learning-progress">

        <div className="dashboard-panel-header">

          <div>

            <h2>
              Learning Progress
            </h2>

            <p>
              Your overall learning activity
            </p>

          </div>

        </div>


        <div className="progress-placeholder">

          {/* Average Score */}

          <div className="progress-stat">

            <div className="progress-stat-top">

              <span>
                Average Score
              </span>

              <strong>
                {loading
                  ? "—"
                  : `${averageScore}%`}
              </strong>

            </div>

            <div className="progress-bar">

              <div
                style={{
                  width: `${Math.min(
                    averageScore,
                    100
                  )}%`,
                }}
              />

            </div>

          </div>


          {/* Quizzes */}

          <div className="progress-stat">

            <div className="progress-stat-top">

              <span>
                Quizzes Completed
              </span>

              <strong>
                {loading
                  ? "—"
                  : quizzesTaken}
              </strong>

            </div>

          </div>


          {/* Flashcards */}

          <div className="progress-stat">

            <div className="progress-stat-top">

              <span>
                Flashcards Generated
              </span>

              <strong>
                {loading
                  ? "—"
                  : flashcards}
              </strong>

            </div>

          </div>

        </div>

      </div>


      {/* ==========================================
          RECENT QUIZ PERFORMANCE
      ========================================== */}

      <div className="dashboard-panel recent-performance">

        <div className="dashboard-panel-header">

          <div>

            <h2>
              Recent Quiz Performance
            </h2>

            <p>
              Your latest quiz results
            </p>

          </div>

        </div>


        {recentQuizzes.length === 0 ? (

          <div className="performance-empty">

            <BarChartEmpty />

            <h3>
              No quiz results yet
            </h3>

            <p>
              Complete a quiz to start
              tracking your performance.
            </p>

          </div>

        ) : (

          <div className="recent-quiz-list">

            {recentQuizzes.map((quiz) => (

              <div
                className="recent-quiz-item"
                key={quiz.attemptId}
              >

                <div className="recent-quiz-info">

                  <strong>
                    {quiz.documentTitle}
                  </strong>

                  <span>
                    {quiz.correctAnswers}/
                    {quiz.totalQuestions}
                    {" "}correct
                  </span>

                </div>


                <div className="recent-quiz-score">

                  <strong>
                    {Number(quiz.score).toFixed(0)}%
                  </strong>

                  <span>
                    {formatDate(
                      quiz.completedAt
                    )}
                  </span>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </section>

  );
}


/* ======================================================
   EMPTY ILLUSTRATION
====================================================== */

function BarChartEmpty() {

  return (

    <div className="performance-icon">

      <div />
      <div />
      <div />
      <div />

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
    }
  );
}