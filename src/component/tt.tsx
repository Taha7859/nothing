"use client";
import "@/styles/FancyButton.css";

export default function FancyButton() {
  return (
    <button className="button">
      {/* rotating dotted border */}
      <span className="dots_border" />

      {/* sparkle svg */}
      <span className="sparkle">
        <svg viewBox="0 0 24 24" className="path" width="24" height="24">
          <path d="M12 2 L15 11 L24 12 L15 13 L12 22 L9 13 L0 12 L9 11 Z" />
        </svg>
      </span>

      {/* button text */}
      <span className="text_button">Click Me</span>
    </button>
  );
}
