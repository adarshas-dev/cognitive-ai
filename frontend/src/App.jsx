import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

import UploadPage from "./pages/UploadPage";
import StudyPage from "./pages/StudyPage";
import QuizPage from "./pages/QuizPage";
import { useTheme } from "./context/ThemeContext";

import {
  Brain,
  UploadCloud,
  BookOpen,
  BrainCircuit,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";
import Footer from "./componentes/Footer";

function Navbar() {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="glass navbar">
      <div className="logo-section">
        <div className="logo-circle">
          <Brain size={28} />
        </div>

        <div>
          <h2>
            Cognitive <span>AI</span>
          </h2>

          <p>AI Powered Flashcard Generation</p>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="nav-links desktop-nav">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          <UploadCloud size={18} />
          Upload
        </Link>

        <Link
          to="/study"
          className={location.pathname === "/study" ? "active" : ""}
        >
          <BookOpen size={18} />
          Study
        </Link>

        <Link
          to="/quiz"
          className={location.pathname === "/quiz" ? "active" : ""}
        >
          <BrainCircuit size={18} />
          Quiz
        </Link>
      </nav>

      {/* Desktop Theme */}
      <div className="right-icons desktop-theme">
        <button
          onClick={() => setTheme("light")}
          className={theme === "light" ? "active-theme" : ""}
        >
          <Sun size={18} />
        </button>

        <button
          onClick={() => setTheme("dark")}
          className={theme === "dark" ? "active-theme" : ""}
        >
          <Moon size={18} />
        </button>
      </div>

      {/* Mobile Menu Button */}

      <button
        className="mobile-menu-btn"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Drawer */}

      {mobileMenuOpen && (
        <div className="mobile-menu">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className={location.pathname === "/" ? "active" : ""}
          >
            <UploadCloud size={18} />
            Upload
          </Link>

          <Link
            to="/study"
            onClick={() => setMobileMenuOpen(false)}
            className={location.pathname === "/study" ? "active" : ""}
          >
            <BookOpen size={18} />
            Study
          </Link>

          <Link
            to="/quiz"
            onClick={() => setMobileMenuOpen(false)}
            className={location.pathname === "/quiz" ? "active" : ""}
          >
            <BrainCircuit size={18} />
            Quiz
          </Link>

          <div className="mobile-theme">
            <button
              onClick={() => setTheme("light")}
              className={theme === "light" ? "active-theme" : ""}
            >
              <Sun size={18} />
              Light
            </button>

            <button
              onClick={() => setTheme("dark")}
              className={theme === "dark" ? "active-theme" : ""}
            >
              <Moon size={18} />
              Dark
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

function App() {
  const [documentId, setDocumentId] = useState(
    () => localStorage.getItem("documentId") || null,
  );

  const handleSetDocumentId = (id) => {
    setDocumentId(id);

    if (id) localStorage.setItem("documentId", id);
    else localStorage.removeItem("documentId");
  };

  return (
    <BrowserRouter>
      <div className="app-background">
        {/* Decorative Background */}
        <div className="background-blob blob-1"></div>
        <div className="background-blob blob-2"></div>
        <div className="background-blob blob-3"></div>

        {/* <Sparkles className="sparkle s1" />
        <Sparkles className="sparkle s2" />
        <Sparkles className="sparkle s3" /> */}

        <div className="dot-grid dots-left"></div>
        <div className="dot-grid dots-right"></div>

        {/* <Header /> */}

        <div className="container">
          <Navbar />

          <Routes>
            <Route
              path="/"
              element={<UploadPage setDocumentId={handleSetDocumentId} />}
            />

            <Route
              path="/study"
              element={<StudyPage documentId={documentId} />}
            />

            <Route
              path="/quiz"
              element={<QuizPage documentId={documentId} />}
            />
          </Routes>

          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
