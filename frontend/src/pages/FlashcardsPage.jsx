import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BrainCircuit,
  FileText,
  Search,
  BookOpen,
  ClipboardCheck,
} from "lucide-react";

import { getMyFlashcardLibrary } from "../api/flashcardApi";

export default function FlashcardsPage() {
  const navigate = useNavigate();

  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadFlashcards();
  }, []);

  async function loadFlashcards() {
    try {
      setLoading(true);
      setError("");

      const res = await getMyFlashcardLibrary();

      setDocuments(res.data);
    } catch (err) {
      console.error("Failed to load flashcards:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load your flashcards."
      );
    } finally {
      setLoading(false);
    }
  }

  const filteredDocuments = documents.filter((document) => {
    const searchText = search.toLowerCase();

    return (
      document.title?.toLowerCase().includes(searchText) ||
      document.fileName?.toLowerCase().includes(searchText)
    );
  });


  /* =====================================================
     LOADING
  ===================================================== */

  if (loading) {
    return (
      <div className="page">
        <section className="flashcards-page">
          <div className="flashcards-loading">
            <BrainCircuit size={28} />

            <p>Loading your flashcards...</p>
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
      <div className="page">
        <section className="flashcards-page">
          <div className="flashcards-error">
            <h3>Something went wrong</h3>

            <p>{error}</p>

            <button
              className="flashcards-retry-btn"
              onClick={loadFlashcards}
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

      <section className="flashcards-page">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="flashcards-page-header">

          <div className="flashcards-heading">

            {/* <div className="flashcards-heading-icon">
              <BrainCircuit size={26} />
            </div> */}

            <div>
              <h1>Flashcards</h1>

              <p>
                Review your generated study cards.
              </p>
            </div>

          </div>


          {/* =================================================
              SEARCH
          ================================================= */}

          {documents.length > 0 && (
            <div className="flashcards-search">

              <Search size={18} />

              <input
                type="text"
                placeholder="Search documents..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

            </div>
          )}

        </div>


        {/* =================================================
            COUNT
        ================================================= */}

        {documents.length > 0 && (
          <div className="flashcards-summary">

            <span>
              {filteredDocuments.length}{" "}
              {filteredDocuments.length === 1
                ? "document"
                : "documents"}
            </span>

          </div>
        )}


        {/* =================================================
            EMPTY STATE
        ================================================= */}

        {documents.length === 0 ? (

          <div className="flashcards-empty">

            <div className="flashcards-empty-icon">
              <BrainCircuit size={32} />
            </div>

            <h2>No flashcards yet</h2>

            <p>
              Upload a study document to generate
              AI-powered flashcards.
            </p>

            <button
              className="flashcards-primary-btn"
              onClick={() => navigate("/upload")}
            >
              <BookOpen size={18} />
              Upload Study Material
            </button>

          </div>

        ) : filteredDocuments.length === 0 ? (

          <div className="flashcards-empty compact">

            <div className="flashcards-empty-icon">
              <Search size={28} />
            </div>

            <h2>No matching documents</h2>

            <p>
              Try searching for a different document.
            </p>

          </div>

        ) : (

          /* =================================================
             DOCUMENT LIST
          ================================================= */

          <div className="flashcards-grid">

            {filteredDocuments.map((document) => (

              <article
                className="flashcard-library-card"
                key={document.documentId}
              >

                {/* Card top */}

                <div className="flashcard-library-top">

                  <div className="flashcard-document-icon">
                    <FileText size={23} />
                  </div>

                  <span className="flashcard-count">
                    {document.flashcardCount}{" "}
                    {document.flashcardCount === 1
                      ? "card"
                      : "cards"}
                  </span>

                </div>


                {/* Document information */}

                <div className="flashcard-library-info">

                  <h2 title={document.title}>
                    {document.title ||
                      document.fileName ||
                      "Untitled Document"}
                  </h2>

                  <p title={document.fileName}>
                    {document.fileName}
                  </p>

                </div>


                {/* Actions */}

                <div className="flashcard-library-actions">

                  <button
                    className="flashcard-study-btn"
                    onClick={() =>
                      navigate(
                        `/study/${document.documentId}`
                      )
                    }
                  >
                    <BookOpen size={17} />
                    Study
                  </button>


                  <button
                    className="flashcard-quiz-btn"
                    onClick={() =>
                      navigate(
                        `/quiz/${document.documentId}`
                      )
                    }
                  >
                    <ClipboardCheck size={17} />
                    Quiz
                  </button>

                </div>

              </article>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}