import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ShieldCheck, BrainCircuit, Zap } from "lucide-react";
import { jwtDecode } from "jwt-decode";

import UploadHero from "../componentes/upload/UploadHero";
import UploadDropZone from "../componentes/upload/UploadDropZone";
import QuestionSlider from "../componentes/quiz/QuestionSlider";
import DifficultySelector from "../componentes/quiz/DifficultySelector";
import PrimaryButton from "../componentes/common/PrimaryButton";
import FeatureCard from "../componentes/flashcard/FeatureCard";
import LoginModal from "../componentes/auth/LoginModal";

import { uploadDocument } from "../api/documentApi";

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState(null);

  const [isDragging, setIsDragging] = useState(false);
  const [numQuestions, setNumQuestions] = useState(5);
  const [difficulty, setDifficulty] = useState("medium");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const { isAuthenticated } = useAuth();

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

    if (e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const uploadFile = async () => {
    setLoading(true);
    setErrorMsg(null);

    try {
      setLoadingMessage("📤 Uploading PDF...");

      const formData = new FormData();

      formData.append("file", file);
      formData.append("count", numQuestions);
      formData.append("difficulty", difficulty);

      const res = await uploadDocument(formData);

      setLoadingMessage("🧠 AI is generating flashcards...");

      await new Promise((resolve) => setTimeout(resolve, 1000));

      setLoadingMessage("🚀 Opening Study Mode...");

      await new Promise((resolve) => setTimeout(resolve, 600));

      navigate(`/study/${res.data.documentId}`);
    } catch (err) {
      console.error(err);

      setErrorMsg(err.response?.data?.message || "Failed to upload document.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) return;

    const token = localStorage.getItem("token");

    const isExpired = (() => {
      try {
        const decoded = jwtDecode(token);
        return decoded.exp * 1000 < Date.now();
      } catch {
        return true;
      }
    })();

    if (!token || isExpired) {
      localStorage.removeItem("token");
      setShowLogin(true);
      return;
    }

    await uploadFile();
  };

  return (
    <>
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
            <div className="error-message animate-fade-in">⚠️ {errorMsg}</div>
          )}

          <div style={{ marginTop: "2rem" }}>
            <div className="questionNumber">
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

          <PrimaryButton
            loading={loading}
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
      <LoginModal
        open={showLogin}
        onClose={() => setShowLogin(false)}
        onLoginSuccess={async () => {
          setShowLogin(false);
          await uploadFile();
        }}
      />
    </>
  );
}
