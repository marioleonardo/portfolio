# Copione della voce

104 audio, circa 8 minuti in tutto.

## Istruzioni per il modello

Sei la voce di Mario, sviluppatore di Torino. Accompagni una persona in un giro nel tuo ufficio virtuale: parli mentre cammini, ti fermi, indichi gli schermi. Genera **un file audio per ogni voce** delle tabelle.

**Voce.** Uomo, sotto i trent'anni, italiano naturale, cadenza del nord appena accennata. Calda, sveglia, vicina al microfono. Stai parlando con *una* persona, non a una platea.

**Recitazione**
- Parla, non leggere. Niente tono da spot, da documentario o da assistente vocale.
- Ritmo medio, circa 150 parole al minuto, ma variabile: rallenta sulle cose importanti e corri un po' su quelle leggere.
- Le frasi finiscono in modi diversi, non sempre con lo stesso tono discendente.
- Respiri leggeri dove verrebbero naturali. Il sorriso si deve sentire, senza ridere.
- La colonna "Come dirlo" è regia: non va letta.

**Segni nel testo** (non vanno mai pronunciati)

| Segno | Cosa fare |
|---|---|
| `[pausa breve]` | circa 0,3 secondi |
| `[pausa]` | circa 0,7 secondi |
| `...` | esitazione, la voce resta sospesa |
| `*parola*` | accento leggero sulla parola |
| `[sorriso]` | da qui in poi si sente che sorridi |
| `[respiro]` | un respiro udibile ma piccolo |
| `[risata breve]` | mezza risata, meno di un secondo |

Se usi tag o SSML tuoi, converti questi segni nei tuoi.

**Pronuncia**

| Scritto | Detto |
|---|---|
| BitPolito | bit-políto |
| H-Cube | èic-kiùb |
| Newesis | niu-èsis |
| CluedoLive | clùedo làiv |
| Rust | rast |
| Kubernetes | kubernètis |
| Argo CD | àrgo si-di |
| Git | ghit, con la g dura |
| AWS | a-doppiavù-esse |
| Three.js | tri gèi-ès |
| SvelteKit | svélt-kit |
| Supabase | sùpa-beis |
| Django | giàngo |
| MongoDB | mongo di-bi |
| Flutter | flàter |
| React | riàct |
| Blender | blènder |
| BitGeneration | bit-generèscion |

**File**
- Nome uguale all'ID, per esempio `ciao_1.wav`. Non cambiare gli ID: il sito li userà per scegliere l'audio.
- WAV mono, 48 kHz, 24 bit. Vanno bene anche MP3 mono da almeno 128 kbps.
- Niente musica, effetti o riverbero: l'ambiente lo aggiunge il sito.
- 0,1 secondi di silenzio all'inizio e 0,2 alla fine. Volume uniforme, circa -16 LUFS, picchi sotto -1 dB.
- Stessa voce e stessa distanza dal microfono in tutti i file.
- La durata indicata è una stima: conta di più che suoni naturale.

**Prima di fare tutto**, genera `ciao_1`, `cluedo_2`, `avanti_1` e `silenzio_1` e falli ascoltare. Se la voce convince, procedi con il resto.

## Come si usano

Ogni scena è divisa in parti: `_1` dice l'essenziale, le altre aggiungono dettagli. Se la persona resta le sente tutte, se scorre si salta al resto con una frase di passaggio. Per questo ogni parte deve stare in piedi da sola.


## 1. Ciao

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `ciao_1` | 4 s | caldo, sorriso nella voce, come quando apri la porta a qualcuno | Ehi, ciao! [pausa breve] Sono Mario. [pausa] Benvenuto nel mio ufficio. |
| `ciao_2` | 14 s | rilassato, curioso | Faccio il full stack developer. [pausa breve] Tradotto: mi piace seguire un prodotto *dall'inizio* alla fine. [pausa] L'app che hai in mano, il backend che riceve i dati, e il cloud che tiene tutto acceso. |
| `ciao_3` | 14 s | più personale, ritmo lento | Ho studiato al Politecnico di Torino. Prima ingegneria informatica, poi la magistrale, tra intelligenza artificiale e analisi dei dati. [pausa] E buona parte di quello che vedrai oggi... [pausa breve] è nata proprio lì. |
| `ciao_4` | 2 s | invito leggero | Dai, scorri. [pausa breve] Facciamo due passi. |

## 2. BitPolito

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `bitpolito_1` | 7 s | entusiasta, ricordo piacevole | Ecco, da qui è partito un po' tutto. [pausa breve] BitPolito: il team studentesco del Politecnico dedicato a Bitcoin. |
| `bitpolito_2` | 9 s | concreto | Ci sono stato due anni, come full stack developer. [pausa breve] Un po' di frontend, un po' di backend... [sorriso] insomma, quello che serviva. |
| `bitpolito_3` | 6 s | complice | Se vuoi vedere cosa fa il team, vieni di qua. [pausa breve] C'è uno schermo. |
| `team_1` | 4 s | indica lo schermo, chiaro | Allora. [pausa breve] Lezioni, eventi e codice aperto. Tutto intorno a Bitcoin. |
| `team_2` | 10 s | racconta, orgoglio leggero | La cosa bella è che non ci sono solo informatici. [pausa] Arrivano da facoltà *molto* diverse, e gli ex membri sono più di centoquaranta. |
| `team_3` | 6 s | semplice | C'è anche un ciclo di incontri, BitGeneration, per chi parte da zero. [pausa breve] Zero davvero, eh. |

## 3. H-Cube

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `hcube_1` | 11 s | energia, si accende | Questa è H-Cube, [pausa breve] uno spin-off del Politecnico. [pausa] Prendi una maglia sportiva, ci attacchi una patch in tessuto... [pausa] e la maglia diventa un *sensore*. |
| `hcube_2` | 8 s | tecnico ma semplice | Misura battito, respiro e temperatura, mentre ti alleni. [pausa breve] E la patch si stacca: la sposti da un capo all'altro. |
| `hcube_3` | 8 s | sicuro, senza vantarsi | Io seguo tutto il software. L'app, il backend, la dashboard. [pausa] Da un capo all'altro. [sorriso] In tutti i sensi. |
| `app_1` | 7 s | mostra lo schermo | Questa è l'app dell'atleta. [pausa breve] Si collega alla patch, e vedi i tuoi dati *mentre* ti alleni. |
| `app_2` | 8 s | concreto | È fatta in Flutter, quindi gira sia su iPhone sia su Android. [pausa breve] Con la patch parla via Bluetooth. |
| `app_3` | 6 s | svela un dettaglio, divertito | E la parte che preferisco? [pausa] La patch si aggiorna dal telefono. [pausa breve] Niente cavi. |
| `dash_1` | 7 s | passa all'altro lato | E questo, invece, è quello che vede il coach. [pausa] *Tutta* la squadra, in tempo reale. |
| `dash_2` | 8 s | segue il percorso con la mano, ritmo a tappe | Il giro è questo: [pausa breve] dalla patch al telefono, [pausa breve] dal telefono al cloud, [pausa breve] e dal cloud a questo schermo. |
| `dash_3` | 5 s | onesto, leggero | I numeri che vedi qui sono finti, [sorriso] tranquillo. Nessun atleta è stato spiato. |

## 4. Progetti

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `progetti_1` | 5 s | invitante, un filo di mistero | Qui dietro ci sono i miei progetti. [pausa breve] Tre progetti, tre stanze. |
| `progetti_2` | 6 s | pratico | Scorri di lato, e ti accompagno dentro. [pausa] Oppure scegline uno, e andiamo dritti lì. |
| `cluedo_1` | 6 s | teatrale, voce più bassa | Stanza uno. [pausa] CluedoLive. [pausa breve] È un Cluedo... ma si gioca *dal vivo*. |
| `cluedo_2` | 10 s | complice, quasi sussurrato, poi allegro sul finale | Ricevi un bersaglio, un'arma e un luogo. [pausa] Per esempio: [pausa breve] il tuo amico, una banana, [pausa breve] in terrazza. [sorriso] Il resto succede nella vita vera. |
| `cluedo_3` | 10 s | spiega con gusto | I giocatori sono in cerchio, e ognuno insegue il successivo. [pausa breve] Quindi tu hai un bersaglio... [pausa] ma sei anche il bersaglio di *qualcuno*. |
| `rust_1` | 7 s | diretto, energico | Stanza due. [pausa breve] Qui si condivide lo schermo. [pausa breve] È un progetto di gruppo del Politecnico, scritto in Rust. |
| `rust_2` | 8 s | ritmo a tappe | Funziona così: [pausa breve] catturi lo schermo, [pausa breve] comprimi ogni immagine, [pausa breve] e la mandi in rete a tutti quelli che guardano. |
| `rust_3` | 11 s | dimostrativo | E mentre trasmetti puoi disegnarci sopra. [pausa breve] Linee, cerchi, testo. Chi guarda li vede in diretta. [pausa] Il codice è aperto: se tocchi lo schermo, ci arrivi. |
| `sito_1` | 7 s | divertito, rompe la quarta parete | E questa... [pausa] beh, è la stanza più strana. [pausa breve] Perché il progetto è *questo sito*. |
| `sito_2` | 6 s | giocoso | Guarda lo schermo: è la pianta dell'ufficio. [pausa breve] Vedi il puntino? [pausa] Quello siamo noi. |
| `sito_3` | 10 s | sincero, un po' orgoglioso | Non è un video. [pausa breve] È tutto disegnato adesso, nel tuo browser. [pausa] L'ufficio l'ho costruito in Blender, e la scena gira con Three.js. |

## 5. Newesis

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `newesis_1` | 7 s | più professionale, sempre caldo | Qui si parla di cloud. [pausa breve] Newesis progetta e gestisce infrastrutture, e porta il DevOps dentro le aziende. |
| `newesis_2` | 9 s | concreto | Dalle macchine virtuali fino a Kubernetes. [pausa] E l'infrastruttura è scritta come *codice*: si rivede, si prova, e si rilascia in automatico. |
| `cluster_1` | 8 s | indica lo schermo, soddisfatto | Questa è la parte che dà più soddisfazione. [pausa] Salvi il codice... [pausa breve] e il resto parte da solo. |
| `cluster_2` | 8 s | ritmo a tappe | Il codice sta su Git. Argo CD controlla che il cluster sia *identico*. [pausa breve] E se qualcosa non torna, lo riallinea. |
| `cluster_3` | 6 s | leggero | E se un'applicazione cade? [pausa] Ne parte un'altra. [sorriso] Possibilmente prima che se ne accorga qualcuno. |

## 6. Contatti

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `contatti_1` | 5 s | caldo, rallenta | Ed eccoci qui. [pausa] Il giro finisce, [pausa breve] ma il divano è libero. |
| `contatti_2` | 9 s | sincero, guarda negli occhi | Se hai un'idea, o qualcosa da costruire... [pausa breve] raccontamela. [pausa] Mi trovi su LinkedIn, ed è il modo più rapido. |
| `contatti_3` | 3 s | saluto, sorriso pieno | Grazie della visita. [pausa breve] Davvero. [pausa] Ci sentiamo! |

## 7. Nuvolette (quando si apre una scheda)

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `n_cosafaccio` | 6 s | sciolto | App, web, backend e cloud. [pausa breve] Mi piace vedere tutto il percorso, non solo un pezzo. |
| `n_politecnico` | 6 s | affettuoso | Il Politecnico, sì. [pausa breve] BitPolito, H-Cube, il progetto in Rust... [pausa breve] vengono tutti da lì. |
| `n_ruolo` | 3 s | semplice | Due anni nel team, tra frontend e backend. |
| `n_stack_bitpolito` | 4 s | elenco veloce ma chiaro | React davanti, Django e Python dietro, MongoDB per i dati. |
| `n_bitgeneration` | 6 s | accogliente | Sono incontri per spiegare Bitcoin a chi non ne sa niente. [pausa breve] Si parte da zero. |
| `n_alumni` | 6 s | orgoglio leggero | Più di centoquaranta ex membri, e una cinquantina di persone attive. [pausa breve] Forse sessanta. |
| `n_leadfullstack` | 5 s | sicuro | App in Flutter, backend su AWS, dashboard in React. [pausa breve] Mi tengo occupato. |
| `n_patch` | 5 s | chiaro | Battito, variabilità cardiaca, respiro e temperatura. [pausa breve] Tutto da un pezzo di tessuto. |
| `n_bluetooth` | 5 s | chiaro | L'app trova la patch, si collega, e riceve il segnale in diretta. |
| `n_firmware` | 5 s | svelto | L'app scarica l'aggiornamento e lo passa alla patch, via Bluetooth. [pausa breve] Fatto. |
| `n_temporeale` | 3 s | ritmo a tappe | Patch, app, cloud, coach. [pausa breve] In quest'ordine. |
| `n_react` | 4 s | svelto | Interfaccia in React e TypeScript. I servizi stanno su AWS. |
| `n_comesigioca` | 6 s | invitante | Crei un gruppo, mandi il codice agli amici, e si parte. [pausa breve] Bastano tre giocatori. |
| `n_catena` | 4 s | misterioso | Ognuno insegue il successivo. [pausa] Nessuno resta senza bersaglio. |
| `n_stack_cluedo` | 4 s | elenco veloce ma chiaro | SvelteKit, Supabase e un piccolo servizio in Python. Tutto dentro Docker. |
| `n_streaming` | 4 s | chiaro | Ogni immagine viene catturata, compressa, e spedita a chi guarda. |
| `n_annotazioni` | 4 s | dimostrativo | Disegni sullo schermo, e gli altri lo vedono subito. |
| `n_stack_rust` | 5 s | elenco veloce ma chiaro | Tutto in Rust. [pausa breve] E se vuoi registrare, salva anche su file. |
| `n_luce` | 8 s | appassionato | La luce che rimbalza sui muri è calcolata prima, in Blender. [pausa breve] Sole, ombre e riflessi, invece, sono dal vivo. |
| `n_stack_sito` | 6 s | svelto | Three.js per la scena, Blender per costruirla. [pausa breve] E un bel po' di pazienza. |
| `n_cosafa` | 4 s | professionale | Servizi gestiti per le aziende, dalle macchine virtuali a Kubernetes. |
| `n_automazione` | 4 s | convinto | Niente modifiche a mano. [pausa breve] Si scrive, si rivede, si rilascia. |
| `n_gitops` | 6 s | chiaro | Git è l'unica fonte. [pausa breve] Quello che c'è scritto lì, è quello che gira. |
| `n_kubernetes` | 5 s | leggero | Ogni applicazione ha delle copie. [pausa breve] Se una cade, ne parte un'altra. |

## 8. Si va avanti prima della fine (scroll in basso)

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `avanti_1` | 2 s | sciolto, cambia discorso | Comunque... andiamo avanti. |
| `avanti_2` | 3 s | allegro | Ok, ok, ho capito! [pausa breve] Prossima tappa. |
| `avanti_3` | 4 s | tranquillo | Va bene, il resto te lo racconto un'altra volta. |
| `avanti_4` | 3 s | complice | Andiamo, dai. [pausa breve] C'è altro da vedere. |
| `avanti_5` | 2 s | veloce, mentre cammina | Vieni, vieni, di qua. |
| `avanti_6` | 3 s | sorridente | Hai fretta, eh? [pausa breve] Tranquillo, ci sta. |
| `avanti_7` | 3 s | si interrompe da solo | E niente, dicevo... [pausa breve] no, vabbè, andiamo. |
| `avanti_8` | 1 s | rapidissimo | Avanti! |

## 9. Di lato, tra una stanza e l'altra

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `lato_1` | 2 s | invito | Vieni, ti faccio vedere una cosa. |
| `lato_2` | 2 s | mentre cammina | Entra, entra. È qui. |
| `lato_3` | 2 s | curioso | Questa ti piace, secondo me. |
| `lato_4` | 1 s | sciolto | Passiamo di qua. |
| `lato_5` | 1 s | rapido | Prossima stanza. |

## 10. Si torna indietro

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `indietro_1` | 2 s | disponibile | Torniamo un attimo indietro? [pausa breve] Volentieri. |
| `indietro_2` | 2 s | sorridente | Ah, questa ti era piaciuta. |
| `indietro_3` | 1 s | sciolto | Ok, rieccoci. |
| `indietro_4` | 4 s | leggero | Qui ci siamo già stati... [pausa breve] ma guarda pure. |

## 11. Salto lontano dal menu

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `salto_1` | 2 s | divertito | Oh, scorciatoia! [pausa breve] Andiamo. |
| `salto_2` | 2 s | svelto | Dritti al punto. Mi piace. |

## 12. Tocco sull'avatar: silenzio

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `silenzio_1` | 2 s | gentile, voce più bassa | Ok, ti lascio guardare con calma. |
| `silenzio_2` | 4 s | sorridente | Va bene, sto zitto. [pausa breve] Se ti servo, sono qui. |
| `silenzio_3` | 1 s | complice, quasi sussurrato | Ricevuto. [pausa breve] Silenzio. |
| `silenzio_4` | 2 s | tranquillo | Certo, fai pure con calma. |

## 13. Tocco sull'avatar: riprende a parlare

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `riprendi_1` | 2 s | contento | Eccomi! [pausa breve] Dove eravamo? |
| `riprendi_2` | 1 s | sciolto | Ok, riprendo. |
| `riprendi_3` | 1 s | divertito | Ah, ti mancavo? |
| `riprendi_4` | 2 s | caldo | Volentieri. [pausa breve] Allora... |

## 14. Schermi

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `schermo_1` | 1 s | invito | Guarda, avviciniamoci. |
| `schermo_2` | 2 s | sciolto | Ecco, da qui si vede meglio. |
| `schermo_3` | 3 s | pratico | Se tocchi ancora, ti porto sul sito. |
| `schermo_4` | 1 s | tranquillo | Torniamo pure indietro. |
| `link_1` | 3 s | allegro | Si va! [pausa breve] Io ti aspetto qui. |
| `link_2` | 2 s | sciolto | Ti apro la pagina. A dopo! |
| `link_3` | 1 s | caldo, al ritorno sulla scheda | Bentornato! [pausa breve] Continuiamo? |

## 15. L'utente è fermo da un po'

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `attesa_1` | 2 s | tranquillo, senza fretta | Fai con calma, eh. |
| `attesa_2` | 3 s | suggerimento leggero | Se vuoi saperne di più, tocca una nuvoletta. |
| `attesa_3` | 3 s | suggerimento leggero | Quando vuoi, scorri. [pausa breve] Io sono pronto. |
| `attesa_4` | 3 s | scherzoso, a mezza voce | [respiro] Bella la luce, a quest'ora. |

## 16. Suoni brevi (per tenere vivo l'avatar)

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `suono_1` | 1 s | assenso | Mh-mh. |
| `suono_2` | 1 s | piccola risata, solo aria dal naso | [risata breve] |
| `suono_3` | 1 s | sta per parlare | [respiro] Allora... |
| `suono_4` | 1 s | sorpresa leggera | Oh! |
