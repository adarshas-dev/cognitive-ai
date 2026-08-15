import React from "react";

import {
  Sparkles,
  FileText,
  GraduationCap,
  Brain,
  BookOpen,
} from "lucide-react";

export default function UploadHero() {
  return (
    <div className="upload-hero">

      {/* Decorative stars */}

      <Sparkles
        className="hero-star star1"
        size={42}
      />

      <Sparkles
        className="hero-star star2"
        size={26}
      />

      <Sparkles
        className="hero-star star3"
        size={22}
      />


      {/* Floating cards */}

      <div className="floating-card card1">
        <FileText size={32} />
      </div>

      <div className="floating-card card2">
        <Brain size={32} />
      </div>

      <div className="floating-card card3">
        <GraduationCap size={32} />
      </div>

      <div className="floating-card card4">
        <BookOpen size={32} />
      </div>


      {/* Heading */}

      <h1>
        Upload <span>Study Material</span>
      </h1>

      <p>
        Convert your PDF into AI-powered flashcards in seconds.
      </p>

    </div>
  );
}