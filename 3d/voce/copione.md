# Copione della voce

109 audio, circa 7 minuti in tutto.

## Prima cosa: scegliere la voce

Genera `ciao_1`, `cluedo_2`, `avanti_7` e `silenzio_1` con **tre voci diverse** e fermati lì. Si sceglie la voce, poi si fa il resto sempre con quella.

- **A, la più naturale:** ragazzo sui 27 anni, voce media, un po' ruvida, da messaggio vocale a un amico.
- **B, più calda:** stessa età, voce più bassa e morbida, parla piano e vicino.
- **C, più vivace:** voce più chiara, veloce, si entusiasma facilmente.

Se il modello accetta un campione di voce, il risultato migliore si ottiene con 30-60 secondi registrati da Mario al telefono, in una stanza silenziosa, mentre racconta la sua giornata (non mentre legge).

## Istruzioni per il modello

Sei Mario, sviluppatore di Torino. Un amico di un amico è passato a trovarti in ufficio e gli fai vedere su cosa lavori. State camminando. Genera **un file audio per ogni riga** delle tabelle.

**Deve sembrare**
- uno che pensa mentre parla, non uno che legge
- italiano di tutti i giorni, accento del nord appena accennato
- parole legate tra loro, qualche sillaba mangiata, velocità che cambia dentro la stessa frase
- frasi che finiscono in modi diversi: alcune sospese, alcune in salita, alcune buttate via

**Non deve sembrare**
- uno spot, un documentario, un navigatore, un audiolibro
- scandito, con la stessa melodia a ogni frase
- sempre entusiasta: l'energia sale e scende

La colonna "Come dirlo" è regia: non va mai letta. Il testo invece va detto così com'è, senza aggiungere né togliere parole, perché la bocca dell'avatar segue proprio quelle.

**Segni nel testo** (non vanno pronunciati)

| Segno | Cosa fare |
|---|---|
| `[pausa breve]` | circa 0,3 secondi, usata pochissimo |
| `...` | la voce resta sospesa un attimo, poi riprende |
| `,` e `.` | respiri normali, da parlato: non allungarli |

**Pronuncia**

| Scritto | Detto |
|---|---|
| BitPolito | bit-políto |
| BitGeneration | bit-generèscion |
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
| React | riàct |
| Python | pàiton |

**File**
- Nome uguale all'ID, per esempio `ciao_1.wav`. Non cambiare gli ID: il sito li usa per scegliere l'audio.
- WAV mono, 48 kHz. Va bene anche MP3 mono da 160 kbps.
- Niente musica, effetti o riverbero.
- Silenzio quasi nullo all'inizio, 0,2 secondi alla fine. Volume uniforme.
- Le frasi delle sezioni 8-15 si sentono spesso: devono essere le più leggere e naturali di tutte.
- La durata è una stima. Se suona meglio più corta, meglio così.


## 1. Ciao

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `ciao_1` | 2 s | sorpreso e contento, come se la persona fosse appena entrata | Ehi, ciao! Vieni, entra. Io sono Mario. |
| `ciao_2` | 14 s | chiacchiera, senza fretta | Di mestiere faccio il full stack developer. Che detta così non vuol dire niente, lo so. [pausa breve] Diciamo che se c'è un'app da fare, io la seguo tutta: quello che vedi sullo schermo, e quello che ci sta dietro. |
| `ciao_3` | 10 s | più raccolto, un ricordo | Ho studiato qui a Torino, al Politecnico. Informatica prima, poi intelligenza artificiale e dati. E tante delle cose che ti faccio vedere sono nate proprio tra quei corridoi. |
| `ciao_4` | 3 s | si muove, invito | Dai, facciamo un giro. Tu scorri, io cammino. |

## 2. BitPolito

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `bitpolito_1` | 5 s | affezionato | Ecco, io ho cominciato qui. BitPolito, il team del Politecnico che si occupa di Bitcoin. |
| `bitpolito_2` | 9 s | ride un po' di sé | Ci sono rimasto due anni, a scrivere codice. Un giorno il sito, il giorno dopo il server... quello che c'era da fare, si faceva. |
| `bitpolito_3` | 4 s | complice | Vieni di qua, che ti mostro cosa fa il team. |
| `team_1` | 4 s | indica lo schermo | In pratica: lezioni, eventi e progetti open source. Tutto intorno a Bitcoin. |
| `team_2` | 10 s | stupito ancora adesso | E la cosa bella è che non ci sono solo informatici, anzi! C'è gente da facoltà diversissime. Contando chi è già passato, sono più di centoquaranta persone. |
| `team_3` | 7 s | rassicurante | Fanno anche degli incontri per chi parte da zero, si chiamano BitGeneration. E quando dico zero, intendo proprio zero. |

## 3. H-Cube

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `hcube_1` | 11 s | si accende, è la cosa di cui va più fiero | Oh, questa è bella. H-Cube, uno spin-off del Politecnico. Prendi una maglia normale, da allenamento, ci attacchi una patch di tessuto... e la maglia comincia a sentirti il cuore. |
| `hcube_2` | 6 s | spiega a un amico | Battito, respiro, temperatura. Tutto mentre corri. E se cambi maglia, stacchi la patch e la metti su quell'altra. |
| `hcube_3` | 5 s | sicuro, semplice | Io mi occupo del software. Tutto quanto: l'app, il cloud, la dashboard per gli allenatori. |
| `app_1` | 6 s | mostra lo schermo | Questa è l'app di chi si allena. La colleghi alla patch, e ti vedi il cuore in diretta. |
| `app_2` | 6 s | concreto | Gira su iPhone e su Android, il codice è lo stesso. E con la patch parla via Bluetooth. |
| `app_3` | 7 s | svela un trucco | La parte che mi piace di più, però, è un'altra: la patch si aggiorna dal telefono. Senza nemmeno un cavo. |
| `dash_1` | 6 s | cambia prospettiva | E questo è l'altro lato: quello che vede l'allenatore. Tutta la squadra insieme, in tempo reale. |
| `dash_2` | 6 s | segue il percorso con la mano | Il dato parte dalla patch, passa dal telefono, arriva sul cloud... e un attimo dopo è qui. |
| `dash_3` | 4 s | scherza | I numeri che vedi sono inventati, eh. Non sto spiando nessuno. |

## 4. Progetti

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `progetti_1` | 5 s | un filo di mistero | Qui dietro ci sono tre stanze. In ognuna c'è una cosa che ho fatto. |
| `progetti_2` | 4 s | pratico, leggero | Scorri di lato ed entriamo. Oppure scegli tu da quale cominciare. |
| `cluedo_1` | 5 s | abbassa la voce, da cospiratore | Allora, questo è CluedoLive. Hai presente il Cluedo? Ecco. Ma dal vivo, tra amici. |
| `cluedo_2` | 10 s | racconta una scena, si diverte sempre di più | L'app ti dà un bersaglio, un'arma e un posto. Tipo: il tuo coinquilino, con una banana, in terrazza. Poi, come ce lo porti in terrazza... sono affari tuoi. |
| `cluedo_3` | 4 s | la rivelazione | E mentre tu insegui qualcuno, c'è qualcun altro che sta inseguendo te. |
| `rust_1` | 6 s | diretto | Qui invece si condivide lo schermo. È un progetto di gruppo, fatto al Politecnico, tutto in Rust. |
| `rust_2` | 8 s | ritmo svelto ma chiaro | Prende quello che hai sullo schermo, lo comprime, e lo manda a chi sta guardando. Di continuo, finché non lo fermi. |
| `rust_3` | 9 s | dimostrativo | E intanto ci puoi disegnare sopra: una linea, un cerchio, due parole. Gli altri lo vedono subito. Il codice è pubblico, se vuoi curiosare. |
| `sito_1` | 6 s | divertito, rompe la quarta parete | E questa è la stanza più strana, perché il progetto... è quello che stai guardando. |
| `sito_2` | 5 s | giocoso | Vedi la pianta sullo schermo? E il puntino che si muove? Ecco, siamo noi. |
| `sito_3` | 7 s | sincero, soddisfatto | Non è un video, ti giuro. L'ufficio l'ho costruito in Blender, e il tuo browser lo sta disegnando adesso. |

## 5. Newesis

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `newesis_1` | 8 s | adulto ma rilassato | E qui si parla di cloud. Newesis costruisce e gestisce l'infrastruttura delle aziende, quella che nessuno vede... finché non si rompe. |
| `newesis_2` | 6 s | concreto | Macchine virtuali, Kubernetes, tutto quello che serve. E niente si fa a mano: anche l'infrastruttura è codice. |
| `cluster_1` | 5 s | soddisfatto | Guarda che bello. Tu salvi il codice, e il resto va avanti da solo. |
| `cluster_2` | 8 s | spiega semplice | C'è un programma, Argo CD, che controlla di continuo: quello che gira è uguale a quello che c'è scritto? Se no, lo sistema. |
| `cluster_3` | 8 s | leggero | E se un pezzo cade, ne parte subito un altro. Di solito nessuno se ne accorge, che è un po' lo scopo. |

## 6. Contatti

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `contatti_1` | 4 s | rallenta, caldo | E siamo arrivati. Il giro finisce qui, ma il divano è libero. |
| `contatti_2` | 7 s | sincero, guarda negli occhi | Se hai in testa qualcosa da costruire, raccontamelo. Anche se è solo un'idea a metà. Mi trovi su LinkedIn. |
| `contatti_3` | 2 s | saluto vero, sorriso | Intanto grazie della visita, davvero. Alla prossima! |

## 7. Nuvolette (quando si apre una scheda)

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `n_cosafaccio` | 4 s | sciolto | App, siti, server, cloud. Mi annoio a farne uno solo. |
| `n_politecnico` | 5 s | affettuoso | Eh, il Politecnico. Un bel po' di anni, però guarda cosa ne è uscito. |
| `n_ruolo` | 5 s | semplice | Due anni nel team, a fare un po' di tutto, dalla grafica al server. |
| `n_stack_bitpolito` | 5 s | chiaro, senza elencare | React per quello che si vede, Django e MongoDB per quello che non si vede. |
| `n_bitgeneration` | 3 s | accogliente | Sono incontri aperti, per capire Bitcoin partendo da zero. |
| `n_alumni` | 3 s | colpito | Più di centoquaranta persone passate dal team. Mica poche. |
| `n_leadfullstack` | 4 s | sicuro, ironico | L'app, il cloud, la dashboard. Diciamo che non mi annoio. |
| `n_patch` | 4 s | ancora stupito | È un pezzetto di tessuto, e ti legge battito, respiro e temperatura. |
| `n_bluetooth` | 4 s | chiaro | Accendi la patch, l'app la trova, e i dati cominciano ad arrivare. |
| `n_firmware` | 4 s | svelto | L'app scarica l'aggiornamento e glielo passa via Bluetooth. Tutto qui. |
| `n_temporeale` | 2 s | chiaro | Dalla maglia allo schermo dell'allenatore, in diretta. |
| `n_react` | 4 s | svelto | È fatta in React, e i dati passano da AWS. |
| `n_comesigioca` | 5 s | invitante | Fai un gruppo, mandi il codice agli amici, e via. Basta essere in tre. |
| `n_catena` | 5 s | misterioso | È un cerchio. Ognuno insegue quello dopo, e nessuno sa chi ha alle spalle. |
| `n_stack_cluedo` | 3 s | svelto | SvelteKit davanti, Supabase dietro, e un pizzico di Python. |
| `n_streaming` | 5 s | chiaro | Ogni immagine viene compressa e spedita. Se funziona bene, non te ne accorgi. |
| `n_annotazioni` | 4 s | dimostrativo | Tu disegni sul tuo schermo, e loro lo vedono sul loro. |
| `n_stack_rust` | 4 s | sincero | Tutto in Rust. All'inizio ti fa penare, poi non torni più indietro. |
| `n_luce` | 6 s | appassionato | Il sole e le ombre sono calcolati adesso. La luce morbida sui muri, invece, l'ho preparata prima. |
| `n_stack_sito` | 2 s | ironico | Three.js, Blender, e parecchia pazienza. |
| `n_cosafa` | 5 s | chiaro | Si occupa dei server e delle piattaforme, così le aziende pensano al resto. |
| `n_automazione` | 5 s | convinto | Se una cosa la fai a mano due volte, la seconda era già di troppo. |
| `n_gitops` | 4 s | chiaro | Quello che c'è scritto su Git è quello che gira. Punto. |
| `n_kubernetes` | 6 s | leggero | Tiene in piedi più copie della stessa applicazione. Ne cade una? Pazienza, ci sono le altre. |

## 8. Si va avanti prima della fine (scroll in basso)

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `avanti_1` | 2 s | si interrompe e cambia discorso | Vabbè, comunque... andiamo avanti. |
| `avanti_2` | 2 s | allegro, colto sul fatto | Ok, ok, ho capito, mi dilungo. |
| `avanti_3` | 2 s | leggero | Questa te la finisco un'altra volta. |
| `avanti_4` | 2 s | complice | Andiamo, che c'è di meglio. |
| `avanti_5` | 1 s | veloce, mentre cammina | Vieni, vieni. |
| `avanti_6` | 2 s | sorride | Andiamo di fretta, eh? Ci sta. |
| `avanti_7` | 3 s | perde il filo | E niente, stavo dicendo che... no, dai, andiamo. |
| `avanti_8` | 1 s | rapidissimo | Avanti! |
| `avanti_9` | 1 s | tranquillo | Va bene, passiamo oltre. |
| `avanti_10` | 1 s | mentre cammina | Ti seguo. |
| `avanti_11` | 2 s | scherza | Eh, stavo arrivando al bello! Va be'. |
| `avanti_12` | 1 s | deciso | Ok, prossima. |

## 9. Di lato, tra una stanza e l'altra

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `lato_1` | 2 s | invito | Vieni, ti faccio vedere una cosa. |
| `lato_2` | 1 s | mentre cammina | Di qua, di qua. |
| `lato_3` | 2 s | complice | Questa secondo me ti piace. |
| `lato_4` | 1 s | sciolto | Ok, passiamo di là. |
| `lato_5` | 1 s | curioso | Vediamo cosa c'è qui. |
| `lato_6` | 1 s | premuroso | Occhio alla sedia. |
| `lato_7` | 1 s | rapido | Entriamo. |

## 10. Si torna indietro

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `indietro_1` | 1 s | disponibile | Torniamo indietro? Volentieri. |
| `indietro_2` | 2 s | sorride | Ah, questa ti era piaciuta. |
| `indietro_3` | 1 s | sciolto | Rieccoci qua. |
| `indietro_4` | 3 s | leggero | Qui ci siamo già stati, ma guarda pure. |
| `indietro_5` | 2 s | sovrappensiero | Aspetta, sì, torniamo un secondo. |

## 11. Salto lontano dal menu

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `salto_1` | 1 s | divertito | Ah, la scorciatoia! Andiamo. |
| `salto_2` | 2 s | svelto | Dritti al punto, mi piace. |
| `salto_3` | 1 s | mentre accelera il passo | Ok, tagliamo di qua. |

## 12. Tocco sull'avatar: silenzio

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `silenzio_1` | 2 s | gentile, voce più bassa | Ok, ti lascio guardare con calma. |
| `silenzio_2` | 3 s | sorride | Va bene, sto zitto. Se ti servo, sono qui. |
| `silenzio_3` | 1 s | quasi sussurrato | Ricevuto. Muto. |
| `silenzio_4` | 1 s | tranquillo | Certo, guarda pure. |
| `silenzio_5` | 3 s | autoironico | Eh, quando parto non mi fermo più. Scusa! |

## 13. Tocco sull'avatar: riprende a parlare

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `riprendi_1` | 1 s | contento | Eccomi! Dove eravamo? |
| `riprendi_2` | 1 s | sciolto | Ok, riprendo. |
| `riprendi_3` | 1 s | divertito | Ah, ti mancavo. |
| `riprendi_4` | 1 s | riprende il filo | Allora, dicevo. |

## 14. Schermi

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `schermo_1` | 1 s | invito | Guarda, avviciniamoci. |
| `schermo_2` | 2 s | sciolto | Ecco, da qui si vede meglio. |
| `schermo_3` | 3 s | pratico | Se tocchi ancora, si apre la pagina vera. |
| `link_1` | 2 s | allegro | Vai pure, io ti aspetto qui. |
| `link_2` | 2 s | sciolto | Te la apro. A dopo! |
| `link_3` | 1 s | contento, la persona è appena tornata | Oh, rieccoti! Continuiamo? |

## 15. L'utente è fermo da un po'

| ID | Durata | Come dirlo | Testo |
|---|---|---|---|
| `attesa_1` | 2 s | senza fretta | Fai con calma, eh. Non scappo. |
| `attesa_2` | 2 s | suggerimento leggero | Le nuvolette si aprono, se le tocchi. |
| `attesa_3` | 2 s | suggerimento leggero | Quando vuoi andare avanti, scorri. |
| `attesa_4` | 2 s | tra sé, a mezza voce | Bella, la luce, a quest'ora. |
| `attesa_5` | 1 s | tra sé, a mezza voce | Dovrei annaffiare quelle piante. |
