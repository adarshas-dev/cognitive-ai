import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UploadCloud,
  FileText,
  Loader2,
  ShieldCheck,
  BrainCircuit,
  Zap,
} from "lucide-react";
import UploadHero from "../componentes/UploadHero";
import UploadDropZone from "../componentes/UploadDropZone";
import QuestionSlider from "../componentes/QuestionSlider";
import DifficultySelector from "../componentes/DifficultySelector";
import PrimaryButton from "../componentes/PrimaryButton";
import FeatureCard from "../componentes/FeatureCard";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8080/api";

export default function UploadPage({ setDocumentId }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState("upload"); // upload, generating
  const [isDragging, setIsDragging] = useState(false);
  const [numQuestions, setNumQuestions] = useState(5);
  const [difficulty, setDifficulty] = useState("medium");
  const [errorMsg, setErrorMsg] = useState(null);
  const [loadingMessage, setLoadingMessage] = useState("");
  const navigate = useNavigate();

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    setErrorMsg(null);
    setLoadingMessage("📤 Uploading PDF...");

    const formData = new FormData();
    formData.append("file", file);

    try {
      // Upload PDF
      const res = await fetch(`${API_URL}/upload/`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setDocumentId(data.id);

        // Step 2
        setLoadingMessage("🧠 Analyzing document...");
        await new Promise((resolve) => setTimeout(resolve, 500));

        setStep("generating");

        // Step 3
        setLoadingMessage("✨ Generating AI flashcards...");

        const genRes = await fetch(`${API_URL}/generate/`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            document_id: data.id,
            num_questions: numQuestions,
            difficulty: difficulty,
          }),
        });

        if (genRes.ok) {
          // Step 4
          setLoadingMessage("📚 Preparing Study Mode...");
          await new Promise((resolve) => setTimeout(resolve, 800));

          navigate("/study");
        } else {
          setErrorMsg(
            "Failed to generate flashcards. The document might be too large or unreadable.",
          );
        }
      } else {
        setErrorMsg("Failed to upload document.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div
        className="glass animate-fade-in"
        style={{
          padding: window.innerWidth <= 768 ? "2rem 1rem" : "3rem 4rem",
          textAlign: "center",
          width: "100%",
        }}
      >
        <UploadHero />

        <UploadDropZone
          file={file}
          isDragging={isDragging}
          handleDragOver={handleDragOver}
          handleDragLeave={handleDragLeave}
          handleDrop={handleDrop}
          setFile={setFile}
        />

        {errorMsg && (
          <div
            className="animate-fade-in"
            style={{
              marginTop: "1.5rem",
              padding: "1rem",
              background: "rgba(60, 10, 10, 0.6)",
              borderLeft: "4px solid #ffb3b3",
              borderRadius: "4px",
              color: "#ffb3b3",
              fontWeight: "bold",
              textAlign: "left",
              textShadow: "0 1px 2px rgba(0,0,0,0.5)",
            }}
          >
            ⚠️ {errorMsg}
          </div>
        )}

        {/* Settings Panel */}
        <div
          style={{
            marginTop: "2rem",
          }}
        >
          <div className="settings">
            <QuestionSlider
              numQuestions={numQuestions}
              setNumQuestions={setNumQuestions}
            />

            <DifficultySelector
              difficulty={difficulty}
              setDifficulty={setDifficulty}
            />
          </div>
        </div>

        {/* Generate Button */}
        <PrimaryButton
          loading={loading}
          step={step}
          numQuestions={numQuestions}
          onClick={handleUpload}
          disabled={!file || loading}
          loadingMessage={loadingMessage}
        />
        <div className="features">
          <FeatureCard
            icon={<ShieldCheck size={28} />}
            title="Secure"
            text="Your PDFs stay private."
          />

          <FeatureCard
            icon={<BrainCircuit size={28} />}
            title="AI Powered"
            text="Generate intelligent flashcards."
          />

          <FeatureCard
            icon={<Zap size={28} />}
            title="Fast"
            text="Ready in just a few seconds."
          />
        </div>
      </div>
    </div>
  );
}
