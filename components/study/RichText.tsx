import { Fragment } from "react";

/** Testo latino: serif, come nei wireframe (README §0) */
export const LATIN_CLASS = "font-['Georgia',serif]";

/**
 * Mini formato dei testi di Studia (types/study.ts): **grassetto**, *corsivo*, __sottolineato__.
 * Gli a capo diventano righe nuove.
 */
export function RichText({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*)/g).map((part, j) => {
            if (part.startsWith("**") && part.endsWith("**")) return <strong key={j}>{part.slice(2, -2)}</strong>;
            if (part.startsWith("__") && part.endsWith("__"))
              return (
                <span key={j} className="underline decoration-1 underline-offset-4">
                  {part.slice(2, -2)}
                </span>
              );
            if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={j}>{part.slice(1, -1)}</em>;
            return <Fragment key={j}>{part}</Fragment>;
          })}
        </Fragment>
      ))}
    </>
  );
}
