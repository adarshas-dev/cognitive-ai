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
      {/* Background Glow */}
      <div className="hero-glow"></div>

      {/* Decorative Icons */}
      <Sparkles className="hero-star star1" size={48} />
      <Sparkles className="hero-star star2" size={28} />
      <Sparkles className="hero-star star3" size={25} />

      {/* Floating Cards */}
      <div className="floating-card card1">
        <FileText size={34} />
      </div>

      <div className="floating-card card2">
        <Brain size={34} />
      </div>

      <div className="floating-card card3">
        <GraduationCap size={34} />
      </div>

      <div className="floating-card card4">
        <BookOpen size={34} />
      </div>

      {/* Badge */}
      {/* <div className="hero-badge">
        <Sparkles size={16} />
        Smart Learning Starts Here
      </div> */}

      {/* Heading */}
      <h1>
        Upload <span>Study Material</span>
      </h1>

      <p>Convert your PDF into AI-powered flashcards in seconds.</p>
    </div>
  );
}
