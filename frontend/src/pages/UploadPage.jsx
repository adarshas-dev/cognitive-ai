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

  const [showLogin, setShowLogin] = useState(false);

  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  /* ======================================================
     DRAG & DROP
  ====================================================== */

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
      const droppedFile = e.dataTransfer.files[0];

      if (droppedFile.type !== "application/pdf") {
        setErrorMsg("Please select a PDF file.");
        return;
      }

      setErrorMsg(null);
      setFile(droppedFile);
    }
  };

  /* ======================================================
     UPLOAD
  ====================================================== */

  const uploadFile = async () => {
    if (!file) return;

    setLoading(true);
    setErrorMsg(null);

    try {
      setLoadingMessage("Uploading PDF...");

      const formData = new FormData();

      formData.append("file", file);
      formData.append("count", numQuestions);
      formData.append("difficulty", difficulty);

      const res = await uploadDocument(formData);

      setLoadingMessage("AI is generating flashcards...");

      await new Promise((resolve) => setTimeout(resolve, 1000));

      setLoadingMessage("Opening Study Mode...");

      await new Promise((resolve) => setTimeout(resolve, 600));

      navigate(`/study/${res.data.documentId}`);

    } catch (err) {
      console.error(err);

      setErrorMsg(
        err.response?.data?.message ||
        "Failed to upload document."
      );

    } finally {
      setLoading(false);
    }
  };

  /* ======================================================
     HANDLE GENERATE
  ====================================================== */

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file || loading) return;

    const token = localStorage.getItem("token");

    if (!token) {
      setShowLogin(true);
      return;
    }

    try {
      const decoded = jwtDecode(token);

      const isExpired =
        decoded?.exp &&
        decoded.exp * 1000 < Date.now();

      if (isExpired) {
        localStorage.removeItem("token");
        setShowLogin(true);
        return;
      }

      await uploadFile();

    } catch (error) {
      console.error(error);

      localStorage.removeItem("token");
      setShowLogin(true);
    }
  };

  /* ======================================================
     RENDER
  ====================================================== */

  return (
    <>
      <div className="page">

        <div className="upload-page">

          <section className="upload-main-card">

            {/* ==========================================
                HERO
            ========================================== */}

            <UploadHero />


            {/* ==========================================
                DROP ZONE
            ========================================== */}

            <UploadDropZone
              file={file}
              isDragging={isDragging}
              handleDragOver={handleDragOver}
              handleDragLeave={handleDragLeave}
              handleDrop={handleDrop}
              setFile={setFile}
            />


            {/* ==========================================
                ERROR
            ========================================== */}

            {errorMsg && (
              <div className="error-message">
                ⚠️ {errorMsg}
              </div>
            )}


            {/* ==========================================
                SETTINGS
            ========================================== */}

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


            {/* ==========================================
                GENERATE BUTTON
            ========================================== */}

            <PrimaryButton
              loading={loading}
              numQuestions={numQuestions}
              onClick={handleUpload}
              disabled={!file || loading}
              loadingMessage={loadingMessage}
            />


            {/* ==========================================
                FEATURES
            ========================================== */}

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

          </section>

        </div>

      </div>

       {/* ==========================================
        LOADING OVERLAY
    ========================================== */}

    {loading && (
      <div className="loading-overlay">

        <div className="loading-card">

          <h2>
            {loadingMessage}
          </h2>

          <p>
            Please wait while AI processes your document.
          </p>

          <div className="loading-dots">
            <span />
            <span />
            <span />
          </div>

        </div>

      </div>
    )}


      {/* ==========================================
          LOGIN MODAL
      ========================================== */}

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