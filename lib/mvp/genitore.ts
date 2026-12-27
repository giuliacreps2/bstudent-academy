/* =====================================================================
   Genitore (flussi 11, 13, 14; mockup/genitore): dati di esempio, tutti qui. Testi copiati dai mockup del 27/12/2026.
   Tema bianco. Il genitore vede costanza e miglioramento, mai i voti. I consensi vengono dopo il pagamento.
   Le pagine del genitore stanno in /genitori (non serve l'account dello studente);
   le due schermate di Sofia («Parte Sofia» 1 e 3) stanno in /my/invito-genitore.
   ===================================================================== */

const G = "/genitori";
export const PARENT_ROUTES = {
  sofia: `${G}/invito`,
  doubts: `${G}/domande`,
  account: `${G}/account`,
  what: `${G}/cosa-fa`,
  trial: `${G}/prova`,
  plan: `${G}/scelta`,
  payment: `${G}/pagamento`,
  paymentBeta: `${G}/pagamento-beta`,
  consents: `${G}/consensi`,
  consentDoubts: `${G}/consensi/domande`,
  done: `${G}/fatto`,
  firstDays: `${G}/primi-giorni`,
  notice: `${G}/avviso`,
  page: `${G}/pagina`,
  settings: `${G}/impostazioni`,
  subscription: `${G}/impostazioni/abbonamento`,
  settingsConsents: `${G}/impostazioni/consensi`,
  endBeta: `${G}/fine-beta`,
  endBetaPrice: `${G}/fine-beta/prezzo`,
  email: `${G}/email`,
  site: `${G}/sito`,
  signIn: `${G}/entra`,
  newAccount: `${G}/nuovo`,
  child: `${G}/nuovo/figlio`,
  invite: `${G}/nuovo/invita`,
  // Le schermate di Sofia
  studentInvite: "/my/invito-genitore",
  studentWaiting: "/my/invito-genitore/mandato",
  series: "/my/series",
} as const;

export const CHILD = "Sofia";
export const PARENT_EMAIL = "mamma.sofia@email.it";

export const SOFIA = {
  title: "Sofia vuole prepararsi meglio in latino",
  text: "Con BStudent studia le regole e si allena a tradurre, un passo alla volta.",
  yes: "Sì, può iniziare",
  ask: "Prima ho qualche domanda",
};

/** Le risposte le scrive Giulia; l'AI sceglie solo tra queste. Se non c'è, «Scrivici» (DECISIONI) */
export type Faq = [question: string, answer: string];
export const DOUBTS = {
  title: "Cosa vuoi sapere?",
  faq: [
    ["Fa i compiti al posto suo?", "No. Prima traduce Sofia, poi arriva la correzione con il perché dell’errore."],
    ["Starà ancora di più al telefono?", "Le sessioni sono brevi, ci sono giorni di riposo e arriva al massimo una notifica al giorno."],
    ["Che dati usate?", "Nome, email, classe e quello che studia. Niente pubblicità."],
    ["Quanto costa?", "I primi 7 giorni sono gratis. Poi scegli tu: 14,90 € al mese o 127 € l’anno. Prima di pagare ti avvisiamo."],
  ] as Faq[],
  first: 0,
  cta: "Va bene, può iniziare",
  no: "Per ora no",
};
export const PHOTO_DOUBTS = {
  title: "Foto e AI: cosa vuoi sapere?",
  faq: [
    ["Nelle foto si vede anche lei?", "Non serve: l’app chiede di inquadrare solo il foglio con la versione."],
    ["Dove finiscono le foto?", "Restano nell’account di Sofia, con le sue versioni. Se lo chiudi, le cancelliamo dopo 30 giorni."],
    ["Cosa ci fa l’AI?", "Legge il foglio e corregge la traduzione. Usa le foto per migliorare solo se accendi quel permesso."],
    ["E se dico di no alle foto?", "Sofia usa BStudent lo stesso. Le manca solo l’interrogazione sulle versioni che le dà la prof."],
  ] as Faq[],
  cta: "Torna ai permessi",
};
export const CHAT = {
  placeholder: "Scrivi la tua domanda",
  noAnswer: "A questa domanda preferiamo risponderti noi.",
  notFound: "Non trovi la risposta?",
  write: "Scrivici",
};

export const ACCOUNT = {
  title: "Crea il tuo account da genitore",
  lead: "Da qui segui i progressi di Sofia e gestisci tutto tu.",
  leadNew: "Da qui segui i progressi di chi studia e gestisci l’abbonamento.",
  google: "Continua con Google",
  or: "oppure",
  email: "La tua email",
  password: "Scegli una password",
  cta: "Crea l’account",
  have: "Ho già un account",
};

export const WHAT = {
  title: "Cosa farà Sofia con BStudent",
  items: [
    { title: "Studia le regole", text: "Con video brevi, un passo alla volta." },
    { title: "Traduce da sola", text: "La correzione arriva dopo, con il perché." },
    { title: "Si prepara in tempo", text: "Per la verifica e per l’interrogazione." },
  ],
  correction: { text: "Presa la città, i nemici ", wrong: "ritorna", right: "ritornarono" },
  date: { month: "GEN", day: "14", label: "Verifica" },
  cta: "Continua",
};

export const TRIAL = {
  big: "Gratis",
  sub: "per 7 giorni",
  title: "Prima vedi se a Sofia serve davvero, poi decidi",
  steps: [
    { date: "Oggi, 4 gennaio", title: "Paghi 0 €", text: "Sofia comincia subito e prova BStudent." },
    { date: "9 gennaio", title: "Ti mostriamo cosa ha fatto", text: "E decidi se continuare." },
    { date: "11 gennaio", title: "Parte l’abbonamento", text: "14,90 € al mese o 127 € l’anno, scegli tu. Ti avvisiamo 2 giorni prima. Se disdici in tempo, non paghi niente." },
  ],
  cta: "Inizia gratis",
};

export const PLANS = {
  title: "Dopo i 7 giorni gratis, scegli tu",
  titleEnd: "La beta finisce oggi. Vuoi continuare?",
  yearly: { name: "Annuale", price: "127 €", per: "l’anno", note: "Risparmi più di 50 €." },
  monthly: { name: "Mensile", price: "14,90 €", per: "al mese", note: "Disdici quando vuoi." },
  tip: "Un anno costa come 6 ore di ripetizioni.",
  cta: "Continua",
  ctaEnd: "Continuiamo",
  today: "Oggi paghi 0 €.",
  stop: "No, ci fermiamo qui",
};

export const PAYMENT = {
  brand: "BStudent",
  rows: [
    ["7 giorni di prova", "0 €"],
    ["Dall’11 gennaio", "127 € l’anno"],
  ],
  rowsBeta: [
    ["7 giorni di prova", "0 €"],
    ["Poi, fino al 2 febbraio", "0 €"],
    ["Dal 3 febbraio", "14,90 € al mese"],
  ],
  today: "Oggi paghi",
  zero: "0 €",
  note: "Il primo pagamento è l’11 gennaio, se non disdici prima.",
  noteBeta: "Siamo in beta: non ti chiediamo la carta. Il 2 febbraio ti chiediamo se vuoi continuare.",
  gpay: "Google Pay",
  card: "oppure con la carta",
  number: "Numero della carta",
  expiry: "Scadenza",
  cvc: "CVC",
  cta: "Attiva la prova gratis",
  warn: "Due giorni prima ti avvisiamo.",
};

export const CONSENTS = {
  label: "Autorizzazione",
  title: "Cosa può fare Sofia?",
  items: [
    { title: "Usare BStudent", text: "Sotto i 14 anni serve il permesso di un genitore.", required: "Necessario per iniziare" },
    { title: "Fotografare le versioni", text: "Solo il foglio, per avere la correzione." },
    { title: "Usare le foto per migliorare l’AI", text: "Così impara a correggere meglio. Facoltativo.", needs: 1 },
  ],
  cta: "Autorizzo",
  ask: "Ho qualche domanda",
};

export const DONE = {
  title: "Sofia può cominciare!",
  text: "Le abbiamo già mandato un messaggio. La prova è gratis fino al 10 gennaio.",
  cta: "Vai alla sua pagina →",
  note: "Ci rientri dal tasto «Genitori» sul sito.",
};

export const EVENTS = {
  title: "Prossimi impegni",
  test: { month: "GEN", day: "14", title: "Verifica di latino", text: "Giovedì. Si sta preparando." },
  oral: { month: "GEN", day: "20", title: "Interrogazione di latino", text: "Mercoledì" },
};
export const PRIVACY = "🔒 Sofia vede questa stessa pagina. Voti ed errori restano suoi.";
export const SETTINGS_LINK = "⚙️ Impostazioni";

export const FIRST_DAYS = {
  title: "Sofia ha appena cominciato",
  constancy: { label: "Costanza", title: "2 giorni di studio questa settimana", text: "Il 9 gennaio ti mostriamo tutto quello che ha fatto nella prova." },
  working: { emoji: "📚", label: "Su cosa lavora", title: "L’ablativo assoluto", text: "Ha cominciato ieri." },
};

export const NOTICE = {
  title: "Ecco cosa ha fatto Sofia in 5 giorni",
  stats: [
    { value: "4", label: "giorni di studio", bg: "#F7E9A9" },
    { value: "2", label: "versioni tradotte", bg: "#BDEBD3" },
  ],
  reviewed: { emoji: "✅", label: "Ha ripassato", title: "L’ablativo assoluto" },
  endTitle: "La prova finisce tra 2 giorni",
  endText: "Lunedì 11 gennaio parte l’abbonamento: 0 € fino al 2 febbraio, poi 14,90 € al mese. Se vuoi continuare non devi fare niente.",
  yes: "Continuiamo",
  cancel: "Disdici, non paghi niente",
};

export const PAGE = {
  title: "Come sta andando Sofia",
  constancy: { label: "Costanza", title: "4 giorni di studio questa settimana", text: "Un mese fa era 1." },
  weeks: [
    { value: 1, label: "3 sett. fa" },
    { value: 2, label: "2 sett. fa" },
    { value: 2, label: "sett. scorsa" },
    { value: 4, label: "questa", now: true },
  ],
  weeksLabel: "Giorni di studio a settimana: 3 sett. fa 1, 2 sett. fa 2, sett. scorsa 2, questa 4",
  can: { emoji: "✅", label: "Cosa sa fare adesso", title: "Traduce l’ablativo assoluto", text: "Un mese fa era ancora difficile." },
  working: { emoji: "📚", label: "Su cosa lavora", title: "I participi", text: "Ha cominciato lunedì." },
};

export const SETTINGS = {
  title: "Impostazioni",
  groups: [
    [
      { title: "Abbonamento", text: "Prova gratis fino al 10 gennaio", to: "subscription" as const },
      { title: "Consensi", text: "Cosa può fare Sofia e i suoi dati", to: "settingsConsents" as const },
    ],
    [
      // TODO (DOMANDE.md): domande frequenti e «Scrivici» non hanno una pagina
      { title: "Domande frequenti", text: "Come disdico? Cosa vedo?", to: null },
      { title: "Scrivici", text: "Per qualsiasi altra cosa", to: null },
    ],
  ],
  exit: "Esci",
};

export const SUBSCRIPTION = {
  title: "Abbonamento",
  now: "Adesso sei in prova",
  price: "0 €",
  until: "fino al 10 gennaio",
  from: { title: "Dall’11 gennaio", text: "0 € fino al 2 febbraio, poi 14,90 € al mese." },
  cancel: { title: "Se disdici", text: "Prima dell’11 gennaio non paghi niente. Quaderno e Diario restano a Sofia finché ha l’account." },
  cta: "Disdici",
};

export const SETTINGS_CONSENTS = {
  title: "Consensi",
  lead: "Puoi cambiare idea quando vuoi.",
  items: [
    { title: "Usare BStudent", text: "Serve per avere un account sotto i 14 anni.", on: true },
    { title: "Fotografare le versioni", text: "Le foto servono a correggere le traduzioni.", on: true },
    { title: "Migliorare l’AI con le foto", text: "Facoltativo.", on: false, needs: 1 },
  ],
  data: { title: "I dati di Sofia", text: "Se chiudi l’account li cancelliamo dopo 30 giorni.", link: "Leggi l’informativa" },
  cta: "Salva",
};

export const END_BETA = {
  title: "Cosa è cambiato in questi 30 giorni?",
  lead: "Scegli tutto quello che hai notato.",
  options: ["Voti più alti", "Meno ripetizioni", "Studia senza che glielo ricordi", "Verifiche con meno ansia", "Un metodo per tradurre", "Non è cambiato niente"],
  cta: "Continua",
};

export const EMAIL = {
  subject: "Sofia ti chiede di attivare BStudent",
  from: "BStudent",
  to: `a ${PARENT_EMAIL}`,
  when: "adesso",
  title: "Sofia vuole prepararsi meglio in latino",
  text: "Studia le regole e si allena a tradurre, un passo alla volta. I primi 7 giorni sono gratis.",
  cta: "Guarda come funziona",
  have: "Hai già un account?",
  manage: "Gestisci l’abbonamento",
  ignore: "Non conosci Sofia? Ignora questa email.",
};

export const SITE = {
  brand: "BStudent",
  parents: "Genitori",
  title: "Il latino, un passo alla volta",
  text: "Studi le regole, traduci e arrivi alla verifica in tempo.",
  start: "Comincia gratis",
  have: "Ho già un account",
};

export const SIGN_IN = {
  title: "Entra come genitore",
  lead: "Trovi i progressi, l’abbonamento e i consensi.",
  password: "Password",
  forgot: "Password dimenticata?",
  cta: "Entra",
  first: "È la prima volta? Crea l’account",
};

export const CHILD_FORM = {
  title: "Per chi è BStudent?",
  lead: "L’invito lo mandi tu, alla fine.",
  name: "Il suo nome",
  classLabel: "Che classe fa alle superiori?",
  classes: ["Prima", "Seconda", "Terza", "Quarta", "Quinta"],
  initial: 1,
  cta: "Continua",
};

export const INVITE = {
  title: "Ora invita Sofia",
  card: "Sofia, puoi cominciare!",
  text: "Il tuo posto su BStudent è pronto.",
  whatsapp: "Manda con WhatsApp",
  copy: "Copia il link",
};

/** Le due schermate di Sofia, tema notte */
export const STUDENT_INVITE = {
  title: "Chi gestisce il tuo abbonamento?",
  lead: "Scrivi l’email di un genitore. Da lì attiva i tuoi 7 giorni gratis.",
  label: "La sua email",
  cta: "Manda l’invito",
};
export const STUDENT_WAITING = {
  emoji: "💌",
  title: "Invito mandato!",
  text: "Appena il genitore attiva la prova, cominci. Intanto i primi 3 episodi sono già tuoi.",
  status: "In attesa",
  change: "Cambia",
  cta: "Guarda la Serie",
  resend: "Rimanda l’invito",
};
