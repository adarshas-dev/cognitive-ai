import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <h3>Cognitive <span>AI</span></h3>
        <p>AI-Powered Flashcard Generation</p>
      </div>

      {/* <div className="footer-links">
        <Link to="/">Upload</Link>
        <Link to="/study">Study</Link>
        <Link to="/quiz">Quiz</Link>
      </div> */}

      <p className="footer-copy">
        © 2026 Cognitive AI. All rights reserved.
      </p>
      {/* <p className="footer-copy">
        © 2026 Cognitive AI
Designed & Developed by Anna Saraphin M
      </p> */}
    </footer>
  );
}