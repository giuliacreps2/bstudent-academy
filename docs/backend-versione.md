# Versione: cosa si aspetta dal backend

Aggiornato il 29 dicembre 2026. Pagine: `/my/version` (materia), `/my/version/latino` (versione consigliata).

## Da aggiungere

- **Ricerca per autore:** la lente cerca gli autori delle versioni, non gli argomenti. Serve l'elenco degli autori che hanno almeno una versione, da filtrare per nome.
- **Lucchetto:** gli autori si vedono sempre col lucchetto e la scritta «Presto», e non si aprono. Per ora è solo grafica: il backend non deve mandare i contenuti chiusi.

- **Versioni per materia (subito dopo l'MVP):** nella scelta della materia le versioni e gli autori cambiano con la materia. Per l'MVP sono fissi, scritti nel frontend, e si guardano soltanto. Poi arrivano dal backend: per ogni materia l'elenco degli autori e quattro versioni.
- **Greco:** si vede con «Arriva presto» e non si apre. Quando ci sono le versioni, il backend dice che la materia è aperta.
- **Finestra delle bustine:** si apre sopra la versione consigliata, solo al primo accesso o nei 7 giorni di prova gratuita. Il primo accesso si capisce già (`docs/backend-home.md`). Serve sapere se lo studente è ancora nei 7 giorni o già abbonato: oggi è fisso su «in prova». La regola è `showsPackIntro` in `lib/homeTop.ts`. Con «Ho capito, non mostrarmelo più» non torna: oggi sta nel cookie `bs-pack-intro-off`, quindi su un altro telefono o computer ricompare. Da salvare nel backend (`hidePackIntro` in `lib/homeAnswers.ts`).

## Dati finti, da sostituire

| Dato | Dove sta oggi |
|---|---|
| Autori della ricerca (oggi ricavati dalle quattro versioni di esempio) | `lib/mvp/version.ts` |
| Materie, autori e versioni di esempio di ogni materia (quelle di greco sono inventate per l'esempio) | `lib/mvp/version.ts` |
| Versione consigliata e tre alternative: titolo, autore, opera, frase, difficoltà da 1 a 3, righe, copertina | `lib/mvp/version.ts` |

Le bustine della barra sono le stesse della Home: vedi `docs/backend-home.md`.
