import { Brain, Sparkles } from "lucide-react";

export default function WelcomeBanner() {
  return (
    <section className="glass animate-fade-in welcome-banner">
      <div className="welcome-content">
        <div className="welcome-icon">
          <Brain size={36} />
        </div>

        <div>
          <h1>
            Welcome to <span>Cognitive AI</span>
          </h1>

          <p>
            Upload your notes, generate AI-powered flashcards, and master any
            subject faster.
          </p>
        </div>
      </div>

      <Sparkles className="welcome-sparkle" size={32} />
    </section>
  );
}