import { useMemo } from "react";

const COLUMN_COUNT = 5;
const CHARS_PER_COLUMN = 10;

function randomColumn(): string {
  return Array.from({ length: CHARS_PER_COLUMN }, () =>
    Math.random() > 0.5 ? "1" : "0",
  ).join("");
}

export function HeroCyberCard({ className = "" }: { className?: string }) {
  const columns = useMemo(
    () =>
      Array.from({ length: COLUMN_COUNT }, (_, index) => ({
        id: index,
        text: randomColumn(),
        duration: 2.6 + (index % 3) * 0.5,
        delay: index * 0.18,
      })),
    [],
  );

  return (
    <div
      className={`hero-portrait-card hero-portrait-card--cyber ${className}`}
      tabIndex={0}
      role="note"
    >
      <span className="hero-cyber-chip__scan" aria-hidden />
      <span className="hero-cyber-chip__rain" aria-hidden>
        {columns.map((column) => (
          <span
            key={column.id}
            className="hero-cyber-chip__col"
            style={{
              animationDuration: `${column.duration}s`,
              animationDelay: `${column.delay}s`,
            }}
          >
            {column.text.split("").map((char, charIndex) => (
              <span key={charIndex}>{char}</span>
            ))}
          </span>
        ))}
      </span>
      <span className="hero-portrait-card__cyber-lines block text-[11px] font-semibold leading-snug text-slate-200">
        <span className="block">Specialization in</span>
        <span className="hero-cyber-chip__keyword mt-px block">cybersecurity</span>
      </span>
    </div>
  );
}