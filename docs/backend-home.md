# Home: cosa si aspetta dal backend

Aggiornato il 28 dicembre 2026. Pagina: `/my/dashboard`.

La Home raccoglie i dati in `lib/home-server.ts` (`getHomeData`). Quale cosa mostrare in alto lo decide `lib/homeTop.ts`: quelle regole restano nel frontend, servono solo i fatti (tipo `HomeFacts` in `types/home.ts`).

## Dopo aver ricaricato la pagina

| Cosa fa lo studente | Oggi | Con il backend |
|---|---|---|
| «Non oggi», «No, riposo», X sull'avviso dell'email | Resta chiuso fino a domani, solo su quel browser | Uguale, su tutti i dispositivi |
| Notifiche lette | Restano lette, solo su quel browser | Lette nel suo account |
| Nota della verifica | Resta, solo su quel browser | Salvata con la verifica |
| «Com'è andata?» | **Ricompare**, anche se ha risposto | Dopo la risposta la verifica non torna tra quelle da chiedere |
| Bustina aperta | **Torna da aprire** | Lo sticker passa nella collezione |
| Avviso dell'abbonamento | Ricompare fino alla scadenza (non ha una X) | Uguale |
| Primo accesso, «No» | Riparte dalla prima domanda | Uguale: finisce quando ha fatto qualcosa |

## Dati già veri

- Nome, email confermata, ruolo admin: utente collegato.
- Giorni di studio della settimana e personaggio.
- Primo accesso: lo capiamo da zero punti, nessuna missione iniziata e nessun giorno di studio.

## Dati finti, da sostituire

| Dato | Dove sta oggi |
|---|---|
| Verifiche e interrogazioni: tipo, materia, argomento, data (può mancare), ripassi con giorno, lavoro e durata | `lib/mvp/homeStates.ts` |
| Ultimo argomento fatto in classe o ultimo errore, con il link alla lezione | `lib/mvp/homeStates.ts` |
| Tipo di scuola e giorni passati senza tradurre | `lib/mvp/homeStates.ts` |
| Data in cui scade l'abbonamento, solo se non si rinnova. Mai il prezzo | `lib/mvp/homeStates.ts` |
| Cose saltate nella registrazione (scuola, avatar, copertina) e nuovi episodi | `lib/mvp/homeStates.ts` |
| Prova attivata o no, per la Home e per la barra | `lib/mvp/trial.ts` |
| Ancora nei 7 giorni di prova gratuita o già abbonato, per la finestra delle bustine (`docs/backend-versione.md`) | `lib/mvp/trial.ts` |
| Bustine da aprire, avanzamento, sticker trovati | `lib/mvp/home.ts` |
| Righe dei quaderni Versione e Interrogazione | `lib/mvp/home.ts` |
| Argomento in corso, serie ed episodio con i minuti, video delle lezioni, livelli, obiettivo della settimana, promemoria del calendario | `lib/home-server.ts` |
| Copertine delle proposte | `components/home/TipCard.tsx` |
| Argomenti della ricerca (regole e lezioni non ci sono ancora) | `lib/study.ts` |

`?stato=` serve solo a provare gli stati in sviluppo: in produzione non fa niente.

## Cosa si salva solo nel browser

| Cosa | Dove | Da cambiare |
|---|---|---|
| Chiusure fino a domani | cookie `bs-home-ask`, `bs-home-rest`, `bs-home-email` | `closeUntilTomorrow` in `lib/homeAnswers.ts` |
| Notifiche lette (ultime 40) | cookie `bs-home-read` | `saveNoticesRead` in `lib/homeAnswers.ts` |
| «Com'è andata?»: esito, voto, altra prova in programma, se vuole le notifiche | localStorage `bs-exam-outcome:<id>` | `saveExamOutcome` in `lib/homeAnswers.ts` |
| Nota della verifica, con le modifiche | localStorage `bs-exam-note:<id>` | `fetchNote` e `storeNote` in `lib/examNotes.ts` |
| Bustine aperte | da nessuna parte: solo finché non si ricarica | `openPack` in `lib/homePacks.ts` |
| Barra laterale aperta o ridotta | cookie `bs-nav` | può restare nel browser |

## Da fare o da decidere

- **Prova non attivata:** il grigio e il lucchetto sono solo grafica. Il backend non deve mandare i contenuti chiusi, e gli indirizzi scritti a mano vanno bloccati. Aperti: i primi 3 episodi di Serie.
- **«Vuoi attivare le notifiche?»** (dopo «Com'è andata?»): salva solo la risposta. Mancano il permesso del telefono e l'invio. Chi le ha già attive non deve più vedere la domanda.
- **Notifiche:** se ne vedono al massimo 10 (`NOTICES_MAX` in `lib/homeTop.ts`). Da decidere che fine fanno le altre.
- **Voto:** va da 1 a 10, a mezzi punti, e può mancare. Nei testi non si commenta mai il voto né lo si lega alla persona.
