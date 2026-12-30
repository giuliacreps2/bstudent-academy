# Versione: cosa si aspetta dal backend

Aggiornato il 30 dicembre 2026. Pagine: `/my/version` (materie, versione consigliata e altre tre; `/my/version/latino` per ora porta lì), poi il flusso: `regola`, `traduce`, `rilegge`, `correzione`, `visti`, `voto`, `griglia`, `adesso`.

## Da aggiungere

- **Ricerca per autore:** la lente cerca gli autori delle versioni, non gli argomenti. Serve l'elenco degli autori che hanno almeno una versione, da filtrare per nome.
- **Lucchetto:** gli autori si vedono sempre col lucchetto e la scritta «Presto», e non si aprono. Per ora è solo grafica: il backend non deve mandare i contenuti chiusi.

- **Versioni per materia (subito dopo l'MVP):** la consigliata, le altre tre e gli autori cambiano con la materia. Per l'MVP c'è solo Latino, scritto nel frontend. Poi arrivano dal backend: per ogni materia l'elenco degli autori e quattro versioni, una consigliata.
- **Dettagli nella card:** toccando una versione si apre nella pagina e quella aperta prima si schiaccia: non c'è una pagina di dettaglio. Per tutte e quattro servono opera, una frase che incuriosisce e gli argomenti grammaticali, i più importanti prima. Oggi per le altre tre sono di esempio, e «Inizia» porta al segnaposto.
- **Greco:** si vede con «Arriva presto» e non si apre. Quando ci sono le versioni, il backend dice che la materia è aperta: la pagina si comporta come con Latino. Oggi si può già toccare per vedere lo scambio, con quattro versioni di prova chiuse.
- **Vedi altro:** sotto le altre tre versioni, per ora col lucchetto. Serve l'elenco di tutte le versioni di una materia.
- **Finestra delle bustine:** si apre sopra la versione consigliata, solo al primo accesso o nei 7 giorni di prova gratuita. Il primo accesso si capisce già (`docs/backend-home.md`). Serve sapere se lo studente è ancora nei 7 giorni o già abbonato: oggi è fisso su «in prova». La regola è `showsPackIntro` in `lib/homeTop.ts`. Con «Ho capito, non mostrarmelo più» non torna: oggi sta nel cookie `bs-pack-intro-off`, quindi su un altro telefono o computer ricompare. Da salvare nel backend (`hidePackIntro` in `lib/homeAnswers.ts`).

- **Flusso della versione:** oggi è solo grafica, con una versione di esempio. Servono: il testo diviso in frasi e gli indizi sulle parole, la traduzione salvata mentre si scrive (oggi resta fra Traduce e Rilegge, ma uscendo si perde), il tempo rimasto, la correzione, il voto con la griglia della scuola, l'argomento da rivedere in Studia.
- **Traduce:** oltre al testo vanno salvati i segni sulle parole (evidenziatore, sottolineatura, nota) e gli aiuti usati, 3 per versione. I minuti a disposizione li decide il backend; finito il tempo si può continuare e la barra conta i minuti in più.
- **Salvataggio:** in pausa si legge «Ultime modifiche salvate». Oggi è solo una scritta: uscendo il testo si perde. Il backend salva da solo mentre si scrive (testo, segni, aiuti aperti, tempo rimasto) e risponde quando ha finito; se non riesce, la pagina non deve dire «salvate».
- **Rilegge:** 5 minuti a parte, decisi dal backend. Si vede solo la traduzione; con la freccia si torna al foglio di Traduce, con latino e segni, e i 5 minuti continuano. Oggi testo, segni e tempo restano solo dentro il flusso (`VersionWork`): uscendo o ricaricando la pagina si perdono.
- **Correzione:** si vede tutta la traduzione con gli errori segnati e numerati, dal più importante; ognuno si apre sotto la sua frase. «Vai al voto» si accende solo quando sono stati aperti tutti: va salvato quali ha aperto. Per ogni errore servono: la frase, le parole sbagliate come le ha scritte lo studente, la correzione e il perché (con le parole latine). Oggi il foglio e gli errori sono di esempio, non quello che ha scritto.
- **Voto in Appunti:** in `/my/version/voto` il post-it vola nell'icona di Appunti e sul post-it c'è scritto «Trovi il voto e le correzioni in Appunti». Oggi è solo grafica: alla consegna il backend deve salvare lì la versione, con voto e correzioni.
- **E adesso:** gli argomenti sbagliati nella versione, al massimo 5, da quello con più errori. Per ognuno: argomento di Studia e numero di errori. Serve anche quante versioni ha fatto per la bustina, contando questa: è lo stesso conto della barra in alto in Home, quindi le due pagine devono leggere lo stesso dato. Dopo la prima e la seconda la bustina si colora di un pezzo e vola nella barra; dopo la terza è vinta e si apre la finestra per strapparla (oggi si vede con `?bustina=vinta`).
- **Pausa:** ferma il tempo e blocca il foglio finché non si riprende. Il backend salva il tempo che resta. Il tempo si ferma anche mentre si guarda un consiglio e mentre la finestra di uscita è aperta: lo deve sapere chi conta i minuti.
- **Uscita:** ✕ chiede «Vuoi davvero lasciare la versione?». Con «Esco» si torna a `/my/version` e la versione resta a metà, da riprendere.
- **Continua da dove avevi lasciato (da costruire alla fine, con tutti gli stati della pagina):** in `/my/version`, prima di «Versione consigliata», la versione lasciata a metà. Serve sapere quale, a che punto è e quanto tempo resta.
- **Aiuti:** un aiuto aperto si chiude e si rilegge toccando la parola con la 💡, senza consumarne un altro. Servono le parole già aperte.
- **Consigli:** i tondi in Traduce (Contenuto, Metodo, Vocabolario) e in Rilegge (Rileggere). Per ognuno: etichetta corta, titolo, immagine del tondo e video in verticale (9:16), in ordine. Serve anche sapere quali lo studente ha già visto.
- **Righe in bianco:** «Ho finito» apre l'avviso se una frase è vuota. Oggi il controllo lo fa la pagina (`TranslateScreen`); il backend lo ripete alla consegna e risponde con le frasi vuote.

## Dati finti, da sostituire

| Dato | Dove sta oggi |
|---|---|
| Autori della ricerca (oggi ricavati dalle quattro versioni di esempio) | `lib/mvp/version.ts` |
| Materie, autori e versioni di esempio di ogni materia (quelle di greco sono inventate per l'esempio) | `lib/mvp/version.ts` |
| Versione consigliata e tre alternative: titolo, autore, opera, frase, difficoltà da 1 a 3, righe, copertina | `lib/mvp/version.ts` |
| Tutto il flusso dopo «Inizia»: consigli, frasi, indizi, errori, voto, griglia | `lib/mvp/versionFlow.ts` |

Le bustine della barra sono le stesse della Home: vedi `docs/backend-home.md`.
