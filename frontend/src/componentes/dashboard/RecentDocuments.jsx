  import { useEffect, useState } from "react";
  import { getMyDocuments, deleteDocument } from "../../api/documentApi";
  import DocumentCard from "./DocumentCard";
  import { Search } from "lucide-react";

  export default function RecentDocuments() {

    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
      loadDocuments();
    }, []);

    async function loadDocuments() {
      try {
        const res = await getMyDocuments();
        setDocuments(res.data);
      } catch (err) {
        console.error(err);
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

    if (loading) {
      return (
        <section className="documents-section">
          <div className="documents-loading">
            Loading documents...
          </div>
        </section>
      );
    }

    const filteredDocuments = documents.filter((doc) =>
      doc.fileName
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    return (
      <section className="documents-section">

        {/* ==================================================
            SECTION HEADER
        ================================================== */}

        <div className="documents-header">

          <div className="documents-section-title">

            <h2>Uploaded Documents</h2>

            <span className="documents-count">
              {filteredDocuments.length}{" "}
              {filteredDocuments.length === 1
                ? "document"
                : "documents"}
            </span>

          </div>


          {/* ==================================================
              SEARCH
          ================================================== */}

          <div className="search-box">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search documents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

        </div>


        {/* ==================================================
            DOCUMENT LIST
        ================================================== */}

        {filteredDocuments.length === 0 ? (

          <div className="empty-state glass">

            <h3>No matching documents</h3>

            <p>
              Try another search or upload a new document.
            </p>

          </div>

        ) : (

          <div className="documents-grid">

            {filteredDocuments.map((doc) => (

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