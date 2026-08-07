import { UploadCloud, BookOpen, BrainCircuit } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <section className="quick-actions">
      <button
        className="quick-action glass"
        onClick={() => navigate("/upload")}
      >
        <UploadCloud size={28} />
        <div>
          <h3>Upload PDF</h3>
          <p>Generate AI flashcards from your notes.</p>
        </div>
      </button>

      <button
        className="quick-action glass"
        onClick={() => navigate("/documents")}
      >
        <BookOpen size={28} />
        <div>
          <h3>My Documents</h3>
          <p>View all uploaded study materials.</p>
        </div>
      </button>

      <button
        className="quick-action glass"
        onClick={() => navigate("/quiz")}
      >
        <BrainCircuit size={28} />
        <div>
          <h3>Quiz Mode</h3>
          <p>Practice with AI-generated quizzes.</p>
        </div>
      </button>
    </section>
  );
}