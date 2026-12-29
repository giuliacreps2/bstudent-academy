/* La prova: il genitore l'ha attivata? Finché non lo fa sono aperti solo i primi 3 episodi di Serie.
   TODO (backend): il valore vero, dallo stesso posto per Home e barra. */

export const TRIAL_ACTIVE = true;

/** Attivata, è ancora nei 7 giorni gratuiti? false: è già abbonato */
export const FREE_TRIAL = true;

/** Per la barra, che non riceve i dati della Home: in sviluppo ?stato=prova la mostra chiusa */
export function isTrialActive(stato: string | null): boolean {
  if (process.env.NODE_ENV !== "production" && stato?.split(",").includes("prova")) return false;
  return TRIAL_ACTIVE;
}
