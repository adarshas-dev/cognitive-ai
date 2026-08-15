import { FileText, BookOpen, BrainCircuit, Trash2, ClipboardCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function DocumentCard({ document, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="document-card glass">
      <div className="document-info">
        <div className="document-icon">
          <FileText size={28} />
        </div>

        <div className="document-details">
          <h3>{document.fileName}</h3>

          <span>
            Uploaded on{" "}
            {new Date(document.uploadedAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      <div className="document-actions">
        <button
          className="btn btn-primary"
          onClick={() => navigate(`/study/${document.id}`)}
        >
          <BookOpen size={18} />
          Study
        </button>

        <button
          className="btn btn-outline"
          onClick={() => navigate(`/quiz/${document.id}`)}
        >
          <ClipboardCheck size={18} />
          Quiz
        </button>

        <button
          className="btn btn-danger"
          onClick={() => onDelete(document.id)}
        >
          <Trash2 size={18} />
          Delete
        </button>
      </div>
    </div>
  );
}