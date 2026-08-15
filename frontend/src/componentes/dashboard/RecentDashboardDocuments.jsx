import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import {
  getMyDocuments,
  deleteDocument,
} from "../../api/documentApi";

import DocumentCard from "../dashboard/DocumentCard";

export default function RecentDashboardDocuments() {
  const navigate = useNavigate();

  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDocuments();
  }, []);

  async function loadDocuments() {
    try {
      const res = await getMyDocuments();

      setDocuments(
        Array.isArray(res.data)
          ? res.data
          : []
      );

    } catch (err) {
      console.error(
        "Failed to load recent documents:",
        err
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this document?"
    );

    if (!confirmed) return;

    try {
      await deleteDocument(id);

      setDocuments((prev) =>
        prev.filter((doc) => doc.id !== id)
      );

    } catch (err) {
      console.error(err);
      alert("Failed to delete document.");
    }
  }

  /*
   * API already returns documents ordered
   * newest → oldest.
   *
   * Dashboard only displays the latest 5.
   */
  const recentDocuments = documents.slice(0, 5);

  if (loading) {
    return (
      <section className="documents-section dashboard-recent-documents">
        <div className="documents-loading">
          Loading documents...
        </div>
      </section>
    );
  }

  return (
    <section className="documents-section dashboard-recent-documents">

      {/* ==================================================
          HEADER
      ================================================== */}

      <div className="documents-header">

        <div className="documents-section-title">

          <h2>
            Uploaded Documents
          </h2>

          <span className="documents-count">
            {documents.length}{" "}
            {documents.length === 1
              ? "document"
              : "documents"}
          </span>

        </div>


        {/* ==================================================
            VIEW ALL
        ================================================== */}

        {documents.length > 0 && (
          <button
            type="button"
            className="view-all-documents-btn"
            onClick={() => navigate("/documents")}
          >
            <span>
              View All Documents
            </span>

            <ArrowRight size={17} />
          </button>
        )}

      </div>


      {/* ==================================================
          RECENT DOCUMENTS
      ================================================== */}

      {recentDocuments.length === 0 ? (

        <div className="empty-state glass">

          <h3>
            No documents yet
          </h3>

          <p>
            Upload a PDF to generate your
            first set of AI flashcards.
          </p>

        </div>

      ) : (

        <div className="documents-grid">

          {recentDocuments.map((doc) => (

            <DocumentCard
              key={doc.id}
              document={doc}
              onDelete={handleDelete}
            />

          ))}

        </div>

      )}

    </section>
  );
}