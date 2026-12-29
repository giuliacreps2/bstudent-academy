import Link from "next/link";

/** Il nome dell'app: porta alla Home. È il marchio, resta nel suo carattere anche con «Aa» */
export function Brand({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/my/dashboard"
      aria-label="BStudent, torna alla Home"
      className={`flex min-h-12 shrink-0 items-center font-[family-name:var(--font-akt-loaded)]! text-[22px] font-extrabold tracking-[-0.02em]! md:text-[24px] ${className}`}
    >
      BStudent
    </Link>
  );
}
