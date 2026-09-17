import React from "react";

export function FallingStars() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Fondo base oscuro */}
      <div className="absolute inset-0 bg-[#050505]" />
      
      {/* Capa de estrellas fugaces */}
      <div className="stars-container">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="shooting-star"
            style={{
              "--top": `${Math.random() * 80}%`,
              "--left": `${Math.random() * 100}%`,
              "--delay": `${Math.random() * 6}s`,
              "--duration": `${2 + Math.random() * 3}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}