# Passaggio: prova del kit Journal sulla Home (16/12/2026)

Copia la cartella `kit-journal-home` dentro la repo **bstudent-academy**, per esempio in `docs/kit-journal/`. Poi incolla il prompt qui sotto nella chat di Claude Code nel tuo terminale.

---

## Prompt da incollare

Prova il nuovo kit UI «Journal» sulla **sola Home dello studente**. È una prova visiva: non tocca il resto dell'app.

**Regole di lavoro**
- Crea un branch locale `prova/home-journal` partendo dal branch su cui sei ora. Lavora e fai commit solo lì.
- Niente push e niente pull request: il push lo fa Giulia.
- Rispondi in italiano, breve e operativo.
- Prima di scrivere codice leggi `AGENTS.md`: questa versione di Next.js ha API diverse da quelle che conosci. Le guide sono in `node_modules/next/dist/docs/`.

**Cosa leggere prima**
1. `docs/kit-journal/tavole/README.md`: le regole del kit. Sono la fonte di verità per lo stile.
2. Le tavole `01-fondamenta.png`, `02-carta.png` e `03-contenuti.png`, e `home-riferimento.png` (la Home approvata è la **prova 2**, a destra).
3. `docs/kit-journal/journal-tokens.css`: i token proposti.

**Cosa fare**
1. Aggiungi i token in `app/globals.css` con il prefisso `--j-`, senza togliere quelli che ci sono già. Esponili a Tailwind 4 in `@theme inline`.
2. Carica il font **Akt** da Google Fonts con `next/font/google`, se il pacchetto lo ha. Se non lo ha, caricalo con un `<link>`. Usalo solo sulla Home per ora.
3. Rifai la Home dello studente con questo stile:
   - Fondo: notte `--j-night` con il cielo viola in alto.
   - Urgenza: un **post-it giallo** leggermente ruotato, con il washi tape. È l'unico giallo della pagina.
   - **Studia** e **Palestra**:
     - card squircle 44 su carta di quaderno, rosa per Studia e azzurra per Palestra, con le righe o i quadretti;
     - un'etichetta in alto, come quella di un quaderno;
     - un cerchio-bottone notte in alto a destra, e tutta la card si può toccare.
   - **Nota personale e calendario:** note tono su tono (`--j-note`, raggio 22). Il testo è normale, mai corsivo.
   - **Lezioni:**
     - card video 16:9 con la professoressa (immagini `t1.jpg`, `t2.jpg`, `t3.jpg`);
     - un'etichetta bianca con il titolo e il bottone ▶ bianco;
     - la pastiglia «📚 Studia» o «🏋️ Palestra».
   - **Barra in basso:** Home · Palestra · Studia (al centro) · Quaderno · Io, con le emoji come icone e sempre l'etichetta.
   - **Bottoni:**
     - sul fondo: primario bianco, secondario `--j-note-solid`, terziario solo testo `--j-tertiary`;
     - sulla carta: primario notte.
4. Usa i dati mock che la Home usa già. Non cambiare API né backend.
5. Controlla i contrasti: il testo deve avere almeno 4,5:1. Il tocco deve essere di almeno 44px. Il focus da tastiera deve essere visibile.
6. Alla fine mostrami uno screenshot da mobile (390px) e uno da desktop, e scrivimi cosa hai cambiato in 3 punti.

**Da non fare**
- Non scrivere mai «missione» nell'interfaccia.
- Niente gradienti sui bottoni o sulle barre.
- Il rosso si usa solo per la correzione, mai per gli errori.
- Non usare il bianco pieno come fondo delle card.
