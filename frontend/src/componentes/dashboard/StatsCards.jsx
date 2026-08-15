import { FileText, Brain, Target, BarChart3 } from "lucide-react";


/* ======================================================
   MINI CHART
====================================================== */

function MiniChart({ color = "purple" }) {

  const chartPaths = {

    purple:
      "M0 42 C10 42 12 29 22 31 C32 33 31 45 43 44 C55 43 57 32 67 36 C77 40 80 46 91 38 C102 30 108 32 118 18 C128 5 137 15 148 8 C159 2 164 19 175 18 C186 17 190 29 202 18 C214 8 218 15 230 10",

    blue:
      "M0 42 C11 42 14 31 24 33 C34 35 33 44 45 43 C57 42 60 34 70 38 C80 42 83 45 94 35 C105 25 111 30 122 18 C133 6 142 15 152 9 C162 3 170 20 181 17 C192 14 198 27 208 19 C218 12 222 16 230 11",

    green:
      "M0 41 C11 42 15 30 25 34 C35 38 40 45 50 38 C60 31 64 36 74 40 C84 44 90 40 100 30 C110 20 116 27 126 18 C136 9 142 17 153 10 C164 3 170 19 181 17 C192 15 198 28 208 20 C218 12 224 16 230 11",

    orange:
      "M0 41 C10 41 15 29 25 33 C35 37 39 45 49 39 C59 33 63 38 73 41 C83 44 89 40 99 29 C109 18 116 27 126 17 C136 6 144 15 154 8 C164 2 172 19 182 17 C192 15 198 27 208 20 C218 13 224 17 230 12",

  };


  const colors = {

    purple: "#7c3aed",
    blue: "#3b82f6",
    green: "#10b981",
    orange: "#f59e0b",

  };


  const strokeColor = colors[color];


  return (

    <div
      className={`mini-chart mini-chart-${color}`}
    >

      <svg
        viewBox="0 0 230 55"
        preserveAspectRatio="none"
        aria-hidden="true"
      >

        {/* Area */}

        <path
          d={`${chartPaths[color]} L230 55 L0 55 Z`}
          fill={strokeColor}
          opacity="0.06"
        />


        {/* Line */}

        <path
          d={chartPaths[color]}
          fill="none"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

      </svg>

    </div>

  );
}


/* ======================================================
   STATS CARDS
====================================================== */

export default function StatsCards({
  stats,
  loading,
}) {

  /*
   * Default values protect the UI while the
   * dashboard request is loading or if the
   * parent has not received data yet.
   */

  const safeStats = {

    documents:
      stats?.documents ?? 0,

    flashcards:
      stats?.flashcards ?? 0,

    quizzesTaken:
      stats?.quizzesTaken ?? null,

    averageScore:
      stats?.averageScore ?? null,

  };


  const cards = [

    {
      title: "Documents",

      value: safeStats.documents,

      description: "Total uploaded",

      icon: <FileText />,

      color: "purple",
    },


    {
      title: "Flashcards",

      value: safeStats.flashcards,

      description: "Total generated",

      icon: <Brain />,

      color: "blue",
    },


    {
      title: "Quizzes Taken",

      value:
        safeStats.quizzesTaken !== null
          ? safeStats.quizzesTaken
          : "—",

      description: "Completed quizzes",

      icon: <Target />,

      color: "green",
    },


    {
      title: "Average Score",

      value:
        safeStats.averageScore !== null
          ? `${safeStats.averageScore}%`
          : "—",

      description: "Across all quizzes",

      icon: <BarChart3 />,

      color: "orange",
    },

  ];


  return (

    <section className="stats-grid">

      {cards.map((card) => (

        <article
          className={`dashboard-stat-card ${card.color}`}
          key={card.title}
        >

          {/* ==================================================
              TOP CONTENT
          ================================================== */}

          <div className="dashboard-stat-main">

            <div className="dashboard-stat-icon">

              {card.icon}

            </div>


            <div className="dashboard-stat-content">

              <h3>

                {loading
                  ? "—"
                  : card.value}

              </h3>


              <p>
                {card.title}
              </p>


              <span>
                {card.description}
              </span>

            </div>

          </div>


          {/* ==================================================
              MINI CHART
          ================================================== */}

          <MiniChart
            color={card.color}
          />

        </article>

      ))}

    </section>

  );
}