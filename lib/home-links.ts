/* =====================================================================
   Indirizzi delle pagine di Ripasso e Studia a cui porta la Home.
   Studia esiste (/my/study, branch feature/studia); quelli del Ripasso
   sono ancora segnaposto: le pagine hanno i loro wireframe nel canvas
   «BStudent — Da zero: Ripasso e Studia (desktop)». Si cambiano solo qui.
   ===================================================================== */

export const HOME_LINKS = {
  /** Flusso «Imposta il tuo studio» (Ripasso) */
  setupStudy: "/my/review/setup",
  /** Riepilogo del Ripasso: «I prossimi giorni» */
  reviewPlan: "/my/review",
  /** Una sessione del Ripasso */
  reviewSession: (n: number) => `/my/review/session/${n}`,
  /** «Che cosa ha ripetuto di più la prof?» (artboard Torna02): riceve l'argomento in ?argomento= */
  lastTopic: "/my/study/last-topic",
  /** Un argomento di Studia, aperto al pezzo indicato */
  studyPiece: (topic: string, piece: number) => `/my/study/${topic}/pezzo/${piece}`,
  /** Serie: la storia a episodi (al posto della Palestra) */
  series: "/my/series",
  /** Segnare una verifica o un'interrogazione */
  addEvent: "/my/calendar",
  /** Video «Come funziona BStudent» */
  howItWorks: "/my/how-it-works",
  /** Ricerca degli argomenti: porta a Studia */
  search: "/my/study",
} as const;
