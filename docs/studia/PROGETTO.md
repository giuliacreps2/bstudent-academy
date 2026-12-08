# Studia: progetto del percorso

Fonte: le schermate `Studia01`–`Studia08`, più `Torna02`, `Ripasso04` e `Ripasso05` (la versione di Studia usa le stesse
schermate), e `BStudent/studia/README.Studia.md`.

**Regola (Giulia, 8/12/2026): si seguono alla lettera i wireframe.** Dove README e immagine non coincidono vale l'immagine.
Il README serve solo per quello che le immagini non mostrano: stati, dati finti, casi limite.

Branch `feature/studia`, nato da `feature/nuova-home` (non da `feature/kit-ui-development`): Studia riceve la ricerca e i link
della nuova Home (`lib/home-links.ts`), che esistono solo lì. Solo dati finti, come la Home; niente push e niente PR.

## 1. Pagine e indirizzi

Tutte le pagine stanno nel layout con la barra di navigazione (`(app)`), come nei wireframe: in alto il percorso di
navigazione (es. «Studia › Ablativo assoluto · Pezzo 1 di 4»), niente barra per uscire né vite.

| Schermata | Indirizzo | Voce attiva nella barra |
|---|---|---|
| Studia01 · ricerca | `/my/study` (`?q=` dalla Home) | Studia |
| Studia02 · scheda argomento | `/my/study/[topic]` | Studia |
| Studia03 · Prima di cominciare | `/my/study/[topic]/prima` | Studia |
| Studia04 · pezzi 1–3 e Studia06 · pezzo 4 | `/my/study/[topic]/pezzo/[n]` | Studia |
| Studia05 · esercizi | `/my/study/[topic]/esercizi` | Studia |
| Versione (Ripasso04 + Ripasso05) | `/my/study/[topic]/versione` | Studia |
| Studia07 · domande a catena | `/my/study/[topic]/domande` | Studia |
| Studia08 · fine argomento | `/my/study/[topic]/fatto` | Studia |
| Torna02 · «Che cosa ha ripetuto di più la prof?» | `/my/study/last-topic?argomento=` | Home |

- Barra di navigazione: Home · Calendario · Palestra · Studia · Quaderno · Io, come nei wireframe. «Studia» porta a `/my/study`.
  La pagina dei Percorsi (`/my/courses`) resta com'è ma non è più nella barra: non la tocco e non la cancello.
- `lib/home-links.ts`: `studyPiece` diventa `/my/study/[topic]/pezzo/[n]`, `search` diventa `/my/study`.

## 2. Ogni schermata, come nel wireframe

- **Studia01**: titolo, sottotitolo, chip Latino / «Greco · presto», «Cerca un argomento», gruppi SINTASSI e MORFOLOGIA,
  in fondo «Ancora nessun argomento iniziato».
- **Studia02**: percorso «Studia › Latino › Sintassi», titolo e sottotitolo, «COME LO STUDIAMO» con gli 8 passi;
  a destra «SERVE SAPERE PRIMA» (Participio perfetto) e «DOPO, COLLEGATI» (Funzioni del participio, Cum narrativo); «Inizia».
- **Studia03**: «1 · TROVALO NEL LIBRO» con «A che pagina è?» e «Non ho il libro con me»; «2 · LE PAROLE DIFFICILI»
  con Lo so / Non lo so e la definizione che si apre; «Inizia il pezzo 1».
- **Studia04** (e pezzi 2–3): stepper a 5 passi, video di Giulia + «SE PREFERISCI LEGGERE», esempio latino, esempio di vita
  reale, «Sul tuo libro…». A destra «RIDILLO CON PAROLE TUE»: «La tua spiegazione» e la checklist «Hai usato queste parole?»,
  poi il bottone al pezzo successivo.
- **Studia05**: «Esercizio n di 5 · tipo», risposta, feedback «Quasi! Il senso c'è.», «Riprova» / «Rileggi il pezzo n»;
  a destra «GLI ESERCIZI» e la regola dei due errori di fila.
- **Studia06**: «Particolarità», tre card; a destra il ridillo con «Confronta con la risposta modello» e «Alla versione».
- **Versione**: Ripasso04 (contesto) e Ripasso05 (righe + pannello «Rivediamola»), con il percorso di navigazione di Studia.
- **Studia07**: frase in evidenza, domande che si sbloccano una alla volta, «PERCHÉ QUESTE DOMANDE».
- **Studia08**: riepilogo a 4 righe, «HAI RAFFORZATO», link al Quaderno; a destra «PROSSIMO ARGOMENTO: Participio congiunto»
  con «Inizia il prossimo» e «Torna alla Home».
- **Torna02**: chip multipli, «Altro? Scrivilo con parole tue», «Facciamo esercizi su questo»; a destra «NON RICORDI NIENTE?»
  con «Studialo da zero».

## 3. Dati finti

- `types/study.ts` e `lib/study.ts`: catalogo di Studia01 e l'argomento completo `ablativo-assoluto` con i testi dei wireframe
  (4 pezzi, 5 esercizi, versione di Cesare *De bello Gallico* I, 2, righe 1–6, 3 domande a catena).
  Gli altri argomenti del catalogo hanno solo la scheda.
- `lib/study-progress.ts`: avanzamento salvato nel browser (`localStorage`): pagina del libro, parole, ridilli, esercizi,
  riga della versione. Serve per «Riprendi» e per la sessione interrotta. Col backend si cambia solo questo file.
- Dove il wireframe non mostra il testo (pezzi 2 e 3, risposta modello del pezzo 4, esercizi 1, 2, 4 e 5) scrivo testi
  segnaposto con un TODO, da sostituire con i tuoi.

## 4. Componenti

- Nuovi in `components/study/`, uno per blocco dei wireframe.
- Esercizi: uso `AnswerField` di `ExercisePanel`. Il pannello intero no: è legato alla missione (timer, aiuti, server).
- Stepper: riprendo l'aspetto di `PlayStepper` con i 5 passi del wireframe; nelle missioni `PlayStepper` resta com'è,
  «Ricompensa» compresa.
- Contesto e traduzione della versione in `components/version/`, perché poi li userà anche il Ripasso.
- Testo latino in serif, come nei wireframe.

## 5. Quello che i wireframe non mostrano (dal README)

- Argomento già iniziato: «Riprendi» al posto di «Inizia»; in Studia01 l'elenco degli iniziati al posto dello stato vuoto.
- Ricerca senza risultati: «Non c'è ancora. Scrivici quale ti serve» (il testo è da confermare con Giulia).
- Video assente: il testo prende tutto lo spazio.
- Sessione interrotta nella versione: riparte dalla riga a cui lo studente era arrivato.

## 6. Ordine di lavoro: una pagina alla volta

Studia01 → Studia02 → Studia03 → pezzi 1–3 → esercizi → particolarità → versione → domande a catena → fine argomento → Torna02.
Stato 8/12/2026: tutte le pagine fatte (Giulia ha chiesto di proseguire in ordine), con dati finti, provate nel browser.
I testi segnaposto e le scelte da confermare sono segnati con `TODO (Giulia)` nel codice.

Da chiedere quando si arriva alla versione: lo stepper di Ripasso04/05 dice Contesto · Traduzione · Errori · Consigli, e
«Consigli» è la chiusura del Ripasso (Ripasso06), che in Studia non c'è.
