import { BookOpen, Sparkles } from "lucide-react";

export default function WelcomeBanner() {
  return (
    <section className="welcome-banner">

      {/* <div className="welcome-icon">
        <BookOpen size={42} strokeWidth={2} />
      </div> */}

      <div className="welcome-content">
        <h1>
          Welcome to <span>CogIn</span>
        </h1>

        <p>
          Upload your notes, generate AI-powered flashcards,
          and master any subject faster.
        </p>
      </div>

      <Sparkles className="welcome-sparkle" size={38} />
    </section>
  );
}