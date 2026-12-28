/* =====================================================================
   Barra laterale aperta o ridotta: la scelta sta in un cookie, così il server
   disegna subito la barra giusta e la pagina non salta al caricamento.
   ===================================================================== */

export const NAV_COOKIE = "bs-nav";
export const NAV_OPEN = "open";

const ONE_YEAR = 60 * 60 * 24 * 365;

// Scelta fatta in questa visita (solo nel browser): vale anche se Next riusa un layout già in cache
let lastChoice: boolean | undefined;

export function navOpenOr(fromCookie: boolean): boolean {
  return lastChoice ?? fromCookie;
}

export function saveNavOpen(open: boolean) {
  lastChoice = open;
  document.cookie = `${NAV_COOKIE}=${open ? NAV_OPEN : "closed"}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
}
