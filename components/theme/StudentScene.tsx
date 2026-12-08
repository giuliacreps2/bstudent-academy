import type { ReactNode } from "react";
import { DEFAULT_BACKGROUND, type StudentBackground } from "@/constants/theme";

// Contenitore dell'area studente: applica lo sfondo scelto (design system «BStudent Notte»).
// Vale in tutta l'app dello studente, lezioni video comprese.
// TODO: passare lo sfondo letto da /me (campo background_theme) quando il backend lo espone.
export default function StudentScene({
  background = DEFAULT_BACKGROUND,
  withScene = true,
  className = "",
  children,
}: {
  background?: StudentBackground;
  // false quando la pagina ha già un suo fondo (es. illustrazione della missione): restano i token del tema
  withScene?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      data-theme={background}
      className={`min-h-screen ${withScene ? "bs-scene" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
