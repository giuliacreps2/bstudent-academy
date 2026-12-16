# Passaggio 2: chiudere la Home Journal (16/12/2026)

Prima copia nella repo le due tavole nuove, `tavole/06-home-completa.png` e `tavole/05-diario-skill.png`, dentro `docs/kit-journal/tavole/`. Poi incolla questo prompt nel terminale, sul branch `prova/home-journal`.

---

## Prompt da incollare

Chiudiamo la Home Journal sul branch `prova/home-journal`. Il riferimento è `docs/kit-journal/tavole/06-home-completa.png`, approvato da Giulia, con i suoi formati smartphone, tablet verticale (768), tablet orizzontale (1024) e desktop. Le regole di stile sono in `docs/kit-journal/tavole/README.md`.

**Regole di lavoro**
- Resta su `prova/home-journal`. Fai commit piccoli, niente push e niente PR.
- Non toccare i margini e i breakpoint che ci sono già: `px-4` su mobile, `md:pl-[128px] md:pr-10`, `xl:pl-[152px] xl:pr-16` e `max-w-[1120px]` restano come sono.
- Usa i dati mock che ci sono già, senza toccare il backend. Se un dato manca, aggiungi un mock tipizzato accanto a quelli esistenti.
- Rispondi in italiano, breve.

**Cosa aggiungere o cambiare**
1. **Ricerca:** una pillola tono su tono (`--j-note`, alta 48px, 🔍 e il testo «Cerca argomenti, regole, lezioni»).
   - Da `md` in su sta nella riga del saluto, tra il nome e la 🔥.
   - Da mobile, e da tablet verticale se non ci sta, va a capo sotto il saluto e occupa tutta la larghezza.
   - Per ora apre solo uno stato vuoto, la ricerca vera viene dopo. Ha l'etichetta accessibile.
2. **Serie di giorni:** la pillola «🔥 N giorni» resta com'è. Non aggiungere XP né punti.
3. **Calendario:**
   - Sotto ogni giorno c'è al massimo un segno:
     - un rettangolino giallo `--j-postit` per verifica o compito;
     - un pallino nel colore della materia per un ripasso;
     - 📝 se c'è una nota.
   - Se ce ne sono più di uno vince il giallo.
   - Il giorno di **oggi resta bianco pieno**, perché si tocca per cambiare gli impegni.
   - Il giorno selezionato apre sotto la riga una striscia tono su tono con i suoi dettagli (per esempio «MER 16 · ● Ripasso · Ablativo assoluto · 📝 1 nota»). All'inizio è selezionato oggi. I giorni sono bottoni con `aria-pressed`.
4. **Il tuo diario (skill):** è una nota tono su tono con dentro:
   - una mini-copertina decorata: lavanda, etichetta «Diario di [nome]», 2–3 emoji come adesivi con il bordo bianco e un pezzetto di washi;
   - accanto, le 4 skill (✍️ Traduzione, 📖 Lessico, 🧩 Grammatica, 🔍 Analisi), ognuna con nome, «Liv. N» e una barra sottile in bianco caldo `--j-warm-white` su un binario al 10%;
   - un link «Apri il diario →», che per ora punta a `/my/progress`.

   I nomi delle skill vengono dai dati, non scriverli fissi nel componente. Dove va:
   - da `lg` in su nella colonna destra, sotto la nota;
   - da mobile e da tablet verticale dopo «Il tuo quaderno di oggi» e prima dei video.
5. **Nota e appunti:**
   - In Home resta solo la nota, il promemoria.
   - Nessun riquadro appunti.
   - Nella card di Studia aggiungi il link «📝 Ultimo appunto», che porta al Quaderno.
6. **Card di Studia:** la barra di avanzamento prende il colore della materia: latino azzurrino `--j-latin`, con un contorno sottile più scuro perché si veda sulla carta rosa.
7. **Video:** togli la pastiglia «Studia» ripetuta su tutti. Restano l'etichetta bianca con il titolo e il bottone ▶. Da tablet verticale mostra 3 video per riga, da `lg` 4.

**Controlli finali**
- Testo con contrasto di almeno 4,5:1.
- Aree da toccare di almeno 44px.
- Focus visibile su ricerca, giorni, card e link.
- Su mobile la barra in basso non deve coprire l'ultimo contenuto.
- Mai scritto «missione» nell'interfaccia.
- Alla fine mandami gli screenshot a 390, 768, 1024 e 1440 px, ed elenca i commit.
