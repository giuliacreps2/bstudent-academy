# Versione: cosa si aspetta dal backend

Aggiornato il 29 dicembre 2026. Pagine: `/my/version` (materie, versione consigliata e altre tre; `/my/version/latino` per ora porta lì), poi il flusso: `video`, `contesto`, `regola`, `traduce`, `rilegge`, `correzione`, `visti`, `voto`, `griglia`, `adesso`.

## Da aggiungere

- **Ricerca per autore:** la lente cerca gli autori delle versioni, non gli argomenti. Serve l'elenco degli autori che hanno almeno una versione, da filtrare per nome.
- **Lucchetto:** gli autori si vedono sempre col lucchetto e la scritta «Presto», e non si aprono. Per ora è solo grafica: il backend non deve mandare i contenuti chiusi.

- **Versioni per materia (subito dopo l'MVP):** la consigliata, le altre tre e gli autori cambiano con la materia. Per l'MVP c'è solo Latino, scritto nel frontend. Poi arrivano dal backend: per ogni materia l'elenco degli autori e quattro versioni, una consigliata.
- **Greco:** si vede con «Arriva presto» e non si apre. Quando ci sono le versioni, il backend dice che la materia è aperta: la pagina si comporta come con Latino. Oggi si può già toccare per vedere lo scambio, con quattro versioni di prova chiuse.
- **Vedi altro:** sotto le altre tre versioni, per ora col lucchetto. Serve l'elenco di tutte le versioni di una materia.
- **Finestra delle bustine:** si apre sopra la versione consigliata, solo al primo accesso o nei 7 giorni di prova gratuita. Il primo accesso si capisce già (`docs/backend-home.md`). Serve sapere se lo studente è ancora nei 7 giorni o già abbonato: oggi è fisso su «in prova». La regola è `showsPackIntro` in `lib/homeTop.ts`. Con «Ho capito, non mostrarmelo più» non torna: oggi sta nel cookie `bs-pack-intro-off`, quindi su un altro telefono o computer ricompare. Da salvare nel backend (`hidePackIntro` in `lib/homeAnswers.ts`).

- **Flusso della versione:** oggi è solo grafica, con una versione di esempio. Servono: il testo diviso in frasi e gli indizi sulle parole, la traduzione salvata mentre si scrive (oggi passando da una schermata all'altra si perde), il tempo rimasto, la correzione, il voto con la griglia della scuola, l'argomento da rivedere in Studia.
- **Traduce:** oltre al testo vanno salvati i segni sulle parole (evidenziatore, sottolineatura, nota) e gli aiuti usati, 3 per versione. I minuti a disposizione li decide il backend; finito il tempo si può continuare e l'anello conta i minuti in più.
- **Righe in bianco:** «Ho finito» apre l'avviso se una frase è vuota. Oggi il controllo lo fa la pagina (`TranslateScreen`); il backend lo ripete alla consegna e risponde con le frasi vuote.
- **Video:** file del video in più qualità, copertina e trascrizione con i secondi di ogni frase (serve anche per i sottotitoli). I video consigliati accanto: elenco in ordine, scelto dal backend.

## Dati finti, da sostituire

| Dato | Dove sta oggi |
|---|---|
| Autori della ricerca (oggi ricavati dalle quattro versioni di esempio) | `lib/mvp/version.ts` |
| Materie, autori e versioni di esempio di ogni materia (quelle di greco sono inventate per l'esempio) | `lib/mvp/version.ts` |
| Versione consigliata e tre alternative: titolo, autore, opera, frase, difficoltà da 1 a 3, righe, copertina | `lib/mvp/version.ts` |
| Tutto il flusso dopo «Inizia»: video, frasi, indizi, errori, voto, griglia | `lib/mvp/versionFlow.ts` |

Le bustine della barra sono le stesse della Home: vedi `docs/backend-home.md`.
