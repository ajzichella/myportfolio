import { useMemo } from "react";

const COLUMN_COUNT = 7;
const CHARS_PER_COLUMN = 14;

function randomColumn(): string {
  return Array.from({ length: CHARS_PER_COLUMN }, () =>
    Math.random() > 0.48 ? "1" : "0",
  ).join("");
}

/** “technically complex” — green accent text; Matrix 01 rain on hover only. */
export function HeroMatrixPill() {
  const columns = useMemo(
    () =>
      Array.from({ length: COLUMN_COUNT }, (_, index) => ({
        id: index,
        text: randomColumn(),
        duration: 2.2 + (index % 4) * 0.45,
        delay: index * 0.22,
      })),
    [],
  );

  return (
    <span className="hero-accent hero-accent--matrix" tabIndex={0}>
      <span className="hero-accent-matrix__rain" aria-hidden>
        {columns.map((column) => (
          <span
            key={column.id}
            className="hero-accent-matrix__col"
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
      <span className="hero-accent-matrix__label">technically complex</span>
    </span>
  );
}