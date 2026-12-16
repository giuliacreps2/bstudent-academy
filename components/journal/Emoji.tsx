/* Emoji usata come icona (regola 6): role="img" con aria-label, sempre accanto a un'etichetta di testo.
   Se l'etichetta accanto dice già la stessa cosa, passare decorative: la emoji diventa aria-hidden
   e lo screen reader non la legge due volte. */

export function Emoji({
  symbol,
  label,
  decorative = false,
  className = "",
}: {
  symbol: string;
  label: string;
  decorative?: boolean;
  className?: string;
}) {
  if (decorative) {
    return (
      <span aria-hidden="true" className={`not-italic ${className}`}>
        {symbol}
      </span>
    );
  }
  return (
    <span role="img" aria-label={label} className={`not-italic ${className}`}>
      {symbol}
    </span>
  );
}
