import type { StudyStepKey, StudyTopic, StudyTopicSummary } from "@/types/study";

/* =====================================================================
   Studia: dati finti e indirizzi (wireframe Studia01–Studia08).
   TODO (backend): argomenti, pezzi, esercizi e versione dal server.
   Nell'MVP un argomento è una missione a 5 tappe (blueprint Percorsi §2.2):
   i 5 passi dello stepper (3 pezzi, esercizi, particolarità) ci stanno sopra.

   Testi: quelli che si leggono nei wireframe sono copiati; gli altri
   (pezzi 2 e 3, risposta modello del pezzo 4, esercizi 1, 2, 4, 5,
   righe 5–6 della versione) sono segnaposto da sostituire con quelli di Giulia.
   ===================================================================== */

/* ------------------------------ Indirizzi ------------------------------ */

export const STUDY_HREF = "/my/study";
export const studyTopicHref = (slug: string) => `${STUDY_HREF}/${slug}`;
export const studyPrimaHref = (slug: string) => `${STUDY_HREF}/${slug}/prima`;
export const studyPieceHref = (slug: string, n: number) => `${STUDY_HREF}/${slug}/pezzo/${n}`;
export const studyExercisesHref = (slug: string) => `${STUDY_HREF}/${slug}/esercizi`;
export const studyVersionHref = (slug: string) => `${STUDY_HREF}/${slug}/versione`;
export const studyChainHref = (slug: string) => `${STUDY_HREF}/${slug}/domande`;
export const studyDoneHref = (slug: string) => `${STUDY_HREF}/${slug}/fatto`;

/** «Come lo studiamo» (Studia02): titolo, riga a destra e indirizzo di ogni passo */
export const STUDY_STEPS: { key: StudyStepKey; title: string; note: string; href: (slug: string) => string }[] = [
  { key: "prima", title: "Prima di cominciare", note: "Il tuo libro e i termini difficili", href: studyPrimaHref },
  { key: "pezzo-1", title: "1 · Che cos’è?", note: "Ridillo con parole tue", href: (s) => studyPieceHref(s, 1) },
  { key: "pezzo-2", title: "2 · Come si forma in latino?", note: "Ridillo con parole tue", href: (s) => studyPieceHref(s, 2) },
  { key: "pezzo-3", title: "3 · Come si traduce?", note: "Ridillo con parole tue", href: (s) => studyPieceHref(s, 3) },
  { key: "esercizi", title: "Esercizi", note: "Sui primi tre pezzi", href: studyExercisesHref },
  { key: "pezzo-4", title: "4 · Particolarità", note: "La parte più difficile", href: (s) => studyPieceHref(s, 4) },
  { key: "versione", title: "Versione", note: "Con il contesto prima", href: studyVersionHref },
  { key: "domande", title: "Domande a catena", note: "Come in interrogazione", href: studyChainHref },
];

/** Stepper dei pezzi (Studia04–Studia06) */
export const PIECE_STEPPER = ["Che cos’è?", "Come si forma", "Come si traduce", "Esercizi", "Particolarità"] as const;

/* ------------------------------ Catalogo ------------------------------ */

export const GROUP_LABEL = { sintassi: "Sintassi", morfologia: "Morfologia" } as const;

/** Argomenti nell'ordine dei chip di Studia01 */
export const STUDY_CATALOG: StudyTopicSummary[] = [
  { slug: "ablativo-assoluto", title: "Ablativo assoluto", group: "sintassi" },
  { slug: "cum-narrativo", title: "Cum narrativo", group: "sintassi" },
  { slug: "proposizioni-finali", title: "Proposizioni finali", group: "sintassi" },
  { slug: "proposizioni-relative", title: "Proposizioni relative", group: "sintassi" },
  { slug: "participio-perfetto", title: "Participio perfetto", group: "morfologia" },
  { slug: "participio-presente", title: "Participio presente", group: "morfologia" },
  { slug: "pronomi-relativi", title: "Pronomi relativi", group: "morfologia" },
  { slug: "terza-declinazione", title: "Terza declinazione", group: "morfologia" },
];

/** Argomenti che non sono nei chip ma a cui portano i collegamenti (Studia02, Studia08) */
const LINKED_ONLY: StudyTopicSummary[] = [
  { slug: "funzioni-del-participio", title: "Funzioni del participio", group: "sintassi" },
  { slug: "participio-congiunto", title: "Participio congiunto", group: "sintassi" },
];

const ALL_SUMMARIES = [...STUDY_CATALOG, ...LINKED_ONLY];

export function getTopicSummary(slug: string): StudyTopicSummary | null {
  return ALL_SUMMARIES.find((t) => t.slug === slug) ?? null;
}

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’'«»"“”.,;:!?()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Ricerca per nome: tutte le parole cercate devono comparire nel titolo */
export function searchTopics(query: string): StudyTopicSummary[] {
  const words = normalize(query).split(" ").filter(Boolean);
  if (words.length === 0) return STUDY_CATALOG;
  return ALL_SUMMARIES.filter((t) => {
    const title = normalize(t.title);
    return words.every((w) => title.includes(w));
  });
}

/* ------------------ «Che cosa ha ripetuto di più la prof?» (Torna02) ------------------ */

/** Punti dell'argomento fra cui scegliere. TODO (Giulia): punti degli altri argomenti */
export const RECALL_POINTS: Record<string, string[]> = {
  "participio-perfetto": ["Come si forma: il tema del supino", "Come si traduce in italiano", "Concorda con il nome", "L’ablativo assoluto"],
  "ablativo-assoluto": ["Che cos’è", "Come si forma", "Come si traduce", "Le particolarità"],
};

/* --------------------- Correzione finta delle risposte --------------------- */

/** Vero se il testo contiene almeno una delle frasi (senza maiuscole, accenti e punteggiatura) */
export function containsAny(text: string, phrases: string[]): boolean {
  const t = ` ${normalize(text)} `;
  return phrases.some((p) => t.includes(normalize(p)));
}

/* ------------------------------ Ablativo assoluto ------------------------------ */

const ABLATIVO_ASSOLUTO: StudyTopic = {
  slug: "ablativo-assoluto",
  title: "Ablativo assoluto",
  group: "sintassi",
  subtitle: "Una frase dentro la frase. Circa un’ora, anche in più volte: riprendi da dove hai lasciato.",
  before: [{ slug: "participio-perfetto", title: "Participio perfetto", note: "Se non ti è chiaro, parti da qui." }],
  after: [
    { slug: "funzioni-del-participio", title: "Funzioni del participio" },
    { slug: "cum-narrativo", title: "Cum narrativo" },
  ],
  bookHint: "Apri l’**indice** in fondo alla grammatica e cerca «ablativo assoluto». Di solito è vicino al participio.",
  hardWords: [
    { term: "Participio", definition: "Una forma del verbo che fa anche da aggettivo: «*preso*», «*vinto*», «*combattente*»." },
    { term: "Ablativo", definition: "Uno dei casi del latino: spesso risponde a «con che cosa?», «quando?», «come?»." },
    {
      term: "Proposizione subordinata",
      definition: "Una frase che dipende da un’altra e da sola non starebbe in piedi: «*quando sono arrivato*, pioveva».",
    },
    { term: "Concordanza", definition: "Due parole concordano quando hanno lo stesso caso, genere e numero." },
  ],
  pieces: [
    {
      n: 1,
      title: "Che cos’è?",
      video: { label: "Video di Giulia · 2 min", src: null },
      text: "È una piccola frase **staccata** dal resto: un nome e un participio, tutti e due in **ablativo**. Dice *quando*, *perché* o *nonostante che cosa* succede l’azione principale.",
      example: { latin: "__Urbe capta__, Romani discesserunt.", italian: "Presa la città, i Romani se ne andarono." },
      realLife: "Come nello sport: «**Finita la partita**, siamo usciti». «Finita la partita» sta in piedi da sola e ti dice quando.",
      ridillo: {
        intro: "Prima dillo a voce alta, poi scrivilo qui.",
        keywords: ["ablativo", "participio", "staccata dalla frase", "quando / perché"],
      },
      nextLabel: "Pezzo 2: come si forma",
    },
    {
      n: 2,
      title: "Come si forma in latino?",
      video: { label: "Video di Giulia · 2 min", src: null },
      // TODO (Giulia): testo segnaposto
      text: "Prendi un **nome** (o un pronome) in ablativo e un **participio** che concorda con lui: stesso caso, genere e numero. Il nome dell’ablativo assoluto *non* è il soggetto della frase principale: per questo la coppia sta da sola, di solito fra due virgole.",
      example: { latin: "__Hostibus victis__, Caesar in castra rediit.", italian: "Vinti i nemici, Cesare tornò nell’accampamento." },
      realLife: "«**Fatti i compiti**, sono andata agli allenamenti»: i compiti non fanno niente nella frase principale, ti dicono solo quando.",
      ridillo: {
        intro: "Prima dillo a voce alta, poi scrivilo qui.",
        keywords: ["nome in ablativo", "participio", "concorda", "non è il soggetto"],
      },
      nextLabel: "Pezzo 3: come si traduce",
    },
    {
      n: 3,
      title: "Come si traduce?",
      video: { label: "Video di Giulia · 2 min", src: null },
      // TODO (Giulia): testo segnaposto
      text: "Prima prova con il **participio** italiano: «*Presa la città*». Se suona strano, sciogli con una **subordinata**: *dopo che*, *mentre*, *poiché*, *sebbene*. Scegli quella che dà senso alla frase principale.",
      example: { latin: "__Signo dato__, milites pugnaverunt.", italian: "Dato il segnale (dopo che fu dato il segnale), i soldati combatterono." },
      realLife: "«**Suonata la campanella**, tutti fuori»: puoi anche dire «dopo che è suonata la campanella». Il senso è lo stesso.",
      ridillo: {
        intro: "Prima dillo a voce alta, poi scrivilo qui.",
        keywords: ["participio", "subordinata", "dopo che / mentre", "il senso della frase"],
      },
      nextLabel: "Agli esercizi",
    },
    {
      n: 4,
      title: "Particolarità",
      subtitle: "La parte più difficile: è quello che fa la differenza tra il 6 e un voto alto.",
      cases: [
        {
          title: "Participio perfetto: prima",
          text: "L’azione dell’ablativo assoluto è avvenuta prima di quella principale.",
          example: { latin: "__Urbe capta__, Romani discesserunt.", italian: "Dopo che la città fu presa, i Romani se ne andarono." },
        },
        {
          title: "Participio presente: nello stesso momento",
          text: "Le due azioni succedono insieme.",
          example: { latin: "__Caesare pugnante__, hostes fugerunt.", italian: "Mentre Cesare combatteva, i nemici fuggirono." },
        },
        {
          title: "Senza participio: il nominale",
          text: "Al posto del participio c’è un nome: console, comandante, re.",
          example: { latin: "__Cicerone consule__, coniuratio patefacta est.", italian: "Sotto il consolato di Cicerone, la congiura fu scoperta." },
        },
      ],
      ridillo: {
        intro: "Prima a voce alta, poi scrivilo. Poi confrontalo con la risposta modello.",
        // TODO (Giulia): risposta modello segnaposto
        model:
          "Il participio mi dice quando: con il perfetto l’azione è avvenuta prima, con il presente succede nello stesso momento. Se al posto del participio c’è un nome come console, è un ablativo assoluto nominale e lo traduco con «sotto…» o «quando era…».",
      },
      nextLabel: "Alla versione",
    },
  ],
  exercises: [
    {
      // TODO (Giulia): esercizio segnaposto
      n: 1,
      kind: "multiple_choice",
      kindLabel: "Scelta multipla",
      prompt: "Qual è l’ablativo assoluto?",
      latin: "Urbe capta, Romani discesserunt.",
      options: [
        { id: 1, text: "Urbe capta" },
        { id: 2, text: "Romani discesserunt" },
        { id: 3, text: "Romani" },
      ],
      correctOptionId: 1,
      rightFeedback: "Nome e participio in ablativo, staccati dal resto.",
      wrongFeedback: "Cerca la coppia nome + participio in ablativo: «Romani» è il soggetto della frase principale.",
      piece: 1,
    },
    {
      // TODO (Giulia): esercizio segnaposto
      n: 2,
      kind: "fill_in",
      kindLabel: "Completa la frase",
      prompt: "Completa con il participio perfetto di «vinco» che concorda con «hostibus».",
      latin: "Hostibus ____, Caesar in castra rediit.",
      accepted: ["victis"],
      rightFeedback: "«Victis» è ablativo plurale, come «hostibus».",
      wrongFeedback: "Il participio deve concordare con «hostibus»: ablativo plurale.",
      piece: 2,
    },
    {
      n: 3,
      kind: "sentence_translation",
      kindLabel: "Traduci la frase",
      latin: "__Hostibus victis__, Caesar in castra rediit.",
      accepted: ["vinti i nemici", "dopo aver vinto i nemici", "dopo che i nemici furono vinti", "sconfitti i nemici", "dopo aver sconfitto i nemici"],
      nearMiss: [
        {
          contains: ["con i nemici vinti"],
          title: "Quasi! Il senso c’è.",
          feedback:
            "In italiano «con i nemici vinti» suona strano. L’ablativo assoluto dice *quando*: prova con «**Vinti i nemici**, …» oppure «**Dopo aver vinto i nemici**, …».",
        },
      ],
      rightFeedback: "L’ablativo assoluto dice quando: prima ha vinto, poi è tornato.",
      wrongFeedback: "Parti da «hostibus victis»: è un ablativo assoluto. Prova con il participio italiano: «Vinti i nemici, …».",
      piece: 3,
    },
    {
      // TODO (Giulia): esercizio segnaposto
      n: 4,
      kind: "sentence_translation",
      kindLabel: "Traduci la frase",
      latin: "__Signo dato__, milites pugnaverunt.",
      accepted: ["dato il segnale", "dopo che fu dato il segnale", "dopo che era stato dato il segnale", "dato il segno"],
      nearMiss: [
        {
          contains: ["con il segnale dato", "col segnale dato"],
          title: "Quasi! Il senso c’è.",
          feedback: "«Con il segnale dato» suona strano. Prova con «**Dato il segnale**, …» oppure «**Dopo che fu dato il segnale**, …».",
        },
      ],
      rightFeedback: "Prima il segnale, poi la battaglia.",
      wrongFeedback: "«Signo dato» è un ablativo assoluto: prova con il participio italiano, «Dato il segnale, …».",
      piece: 3,
    },
    {
      // TODO (Giulia): esercizio segnaposto
      n: 5,
      kind: "multiple_choice",
      kindLabel: "Scelta multipla",
      prompt: "In che caso sono il nome e il participio dell’ablativo assoluto?",
      options: [
        { id: 1, text: "Nominativo" },
        { id: 2, text: "Ablativo" },
        { id: 3, text: "Accusativo" },
      ],
      correctOptionId: 2,
      rightFeedback: "Tutti e due in ablativo: da qui il nome.",
      wrongFeedback: "Il nome te lo dice già: tutti e due sono in ablativo.",
      piece: 2,
    },
  ],
  version: {
    title: "Righe 1–6 · Cesare, De bello Gallico I, 2",
    shortTitle: "Cesare, righe 1–6",
    context: {
      scene: "Video del contesto, o scena se il video non c’è:\nla Gallia, 61 a.C., il personaggio osserva l’assemblea degli Elvezi",
      sceneCaption: "La scena è l’assaggio del mondo antico che verrà.",
      intro: "Cesare racconta in terza persona la sua guerra in Gallia. Qui un nobile degli Elvezi convince il suo popolo a lasciare le proprie terre.",
      sideA: "Cesare e i Romani",
      sideB: "Orgetorige e gli Elvezi",
      properNames: ["Orgetorige", "Elvezi", "Messalla e Pisone, consoli"],
      vocabulary: "*fines* qui sono i **territori**, non «le fini». *copiae* sono le **truppe**, non «le copie».",
    },
    rows: [
      {
        n: 1,
        latin: "Apud Helvetios longe nobilissimus fuit et ditissimus Orgetorix.",
        reference: "Presso gli Elvezi il più nobile e il più ricco fu di gran lunga Orgetorige.",
        help: "Parti dal verbo: «fuit». Chi «fu»? Il soggetto è l’ultima parola.",
        accepted: ["orgetorige"],
      },
      {
        n: 2,
        latin: "Is, M. Messala et M. Pisone consulibus,",
        reference: "Costui, sotto il consolato di Marco Messalla e Marco Pisone,",
        help: "Nome + «consulibus», tutti in ablativo e staccati dal resto: dicono quando.",
        accepted: ["consolato", "quando erano consoli"],
        typicalError: {
          contains: ["essendo consoli"],
          term: "ablativo assoluto",
          explanation:
            "«essendo consoli» è corretto parola per parola, ma in italiano suona strano. È un **ablativo assoluto**: dice *quando* succede il fatto.",
        },
      },
      {
        n: 3,
        latin: "regni cupiditate inductus",
        reference: "spinto dal desiderio di regnare,",
        help: "«inductus» è un participio perfetto: «spinto». Da che cosa? Cerca l’ablativo.",
        accepted: ["desiderio", "brama", "voglia"],
      },
      {
        n: 4,
        latin: "coniurationem nobilitatis fecit",
        reference: "organizzò una congiura dei nobili",
        help: "«fecit» è il verbo; «nobilitatis» è un genitivo: «dei nobili».",
        accepted: ["congiura"],
      },
      {
        // TODO (Giulia): righe 5 e 6 non sono nel wireframe
        n: 5,
        latin: "et civitati persuasit",
        reference: "e convinse il suo popolo",
        help: "«persuadeo» vuole il dativo: «civitati» è a chi.",
        accepted: ["convinse", "persuase"],
      },
      {
        n: 6,
        latin: "ut de finibus suis cum omnibus copiis exirent.",
        reference: "a uscire dai propri territori con tutte le truppe.",
        help: "«ut» + congiuntivo dopo «persuasit»: «a» + infinito.",
        accepted: ["uscire", "uscissero"],
      },
    ],
  },
  chain: {
    sentence: "Is, __M. Messala et M. Pisone consulibus__, regni cupiditate **inductus** coniurationem nobilitatis fecit.",
    why: "Sono quelle che fa il prof all’interrogazione: partono da quello che sai e ti portano all’argomento dopo.",
    questions: [
      {
        question: "Che costrutto è «M. Messala et M. Pisone consulibus»?",
        options: [
          { text: "Ablativo assoluto", correct: true },
          { text: "Complemento di compagnia", correct: false, feedback: "Non c’è «cum»: nome e altro nome in ablativo, staccati dal resto." },
          { text: "Soggetto", correct: false, feedback: "Il soggetto è «Is». Questi nomi sono in ablativo." },
        ],
      },
      {
        question: "Rispetto al solito manca qualcosa: che cosa?",
        options: [
          { text: "Il participio", correct: true, feedback: "Esatto: è un ablativo assoluto nominale, come nelle Particolarità." },
          { text: "Il nome", correct: false, feedback: "I nomi ci sono: Messala e Pisone. Guarda l’altra parola." },
          { text: "La virgola", correct: false, feedback: "Le virgole ci sono. Che cosa c’è di solito accanto al nome?" },
        ],
      },
      {
        question: "E «inductus», invece, a chi si riferisce?",
        options: [
          { text: "A «Is», cioè Orgetorige", correct: true, feedback: "Esatto: concorda con il soggetto. È un participio congiunto, il prossimo argomento." },
          { text: "A «regni»", correct: false, feedback: "«regni» è genitivo, «inductus» è nominativo: non concordano." },
          { text: "A «coniurationem»", correct: false, feedback: "«coniurationem» è accusativo femminile: non concorda con «inductus»." },
        ],
      },
    ],
  },
  next: {
    slug: "participio-congiunto",
    title: "Participio congiunto",
    note: "Viene subito dopo: l’hai appena visto con «inductus» nelle domande a catena.",
  },
  strengthened: [
    { skill: "Grammatica", points: 6 },
    { skill: "Traduzione", points: 4 },
  ],
};

const TOPICS: Record<string, StudyTopic> = { [ABLATIVO_ASSOLUTO.slug]: ABLATIVO_ASSOLUTO };

/** Argomento completo; null se ha solo il nome (contenuti in arrivo) */
export function getTopic(slug: string): StudyTopic | null {
  return TOPICS[slug] ?? null;
}
