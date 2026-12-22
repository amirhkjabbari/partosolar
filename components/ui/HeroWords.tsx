"use client";

export default function HeroWords({
  text,
  delay = 0,
  step = 110,
}: {
  text: string;
  delay?: number;
  step?: number;
}) {
  const words = String(text || "").split(" ").filter(Boolean);
  return (
    <>
      {words.map((word, i) => (
        <span key={i} className="hero-word" style={{ animationDelay: delay + i * step + "ms" }}>
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}