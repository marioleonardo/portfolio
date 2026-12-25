// Righe = scorri in verticale. Fermate (subs) = scorri di lato.
// at: [x, z] dove si ferma l'avatar, tv: schermo che presenta (vedi TVS).
const FACE = { o: [1.3, 1.58, 1.75], l: [-.16, 1.45, 0], f: 36 }
export const TVS = {
  bitpolito: { c: [-4.925, 1.68, 11.75], w: 1.9, h: 1.07, n: [1, 0], px: [1280, 720] },
  app: { c: [-4.925, 1.58, 17.85], w: .8, h: 1.66, n: [1, 0], px: [540, 1120] },
  dash: { c: [-4.925, 1.62, 19.75], w: 1.4, h: 2.0, n: [1, 0], px: [660, 943] },
  cluedo: { c: [-8.6, 1.68, 28.125], w: 2.1, h: 1.18, n: [0, -1], px: [1280, 720] },
  rust: { c: [-15.6, 1.72, 28.125], w: 2.4, h: 1.35, n: [0, -1], px: [1280, 720] },
  sito: { c: [-22.6, 1.72, 28.125], w: 2.4, h: 1.35, n: [0, -1], px: [1280, 720] },
  cloud: { c: [-4.925, 1.68, 37.5], w: 1.9, h: 1.07, n: [1, 0], px: [1280, 720] },
}
export const ROWS = [
  { id: 'ciao', nav: 'Ciao', z: 5.4, color: '#ff5fa2', subs: [{
    tag: 'Torino', title: 'Ciao, sono Mario.', text: 'Full stack developer. Ti porto a fare un giro tra le cose che ho costruito.', cam: FACE, prop: [-4.8, 2.3, 2.6],
    bubbles: [
      { t: 'Cosa faccio', d: 'App mobile, web, backend e cloud.', more: 'Mi piace seguire un prodotto dall’inizio alla fine: l’app che parla via Bluetooth con un sensore, il backend che riceve i dati, la dashboard che li mostra e il cloud che tiene tutto acceso.', chips: ['Flutter', 'React', 'TypeScript', 'Python', 'Rust', 'AWS'] },
      { t: 'Politecnico di Torino', d: 'Ingegneria informatica, poi AI e data analysis.', more: 'Laurea in ingegneria informatica e poi magistrale in AI e data analysis, sempre al Politecnico di Torino. Da qui vengono anche BitPolito, H-Cube e il progetto in Rust.' },
    ] }] },
  { id: 'bitpolito', nav: 'BitPolito', z: 11.7, color: '#ff9d3c', subs: [
    { tag: '2021 – 2023', title: 'BitPolito', text: 'Il team studentesco del Politecnico dedicato a Bitcoin.', cam: FACE, prop: [-4.8, 2.25, 8.9], pose: 'due',
      bubbles: [
        { t: 'Il mio ruolo', d: 'Full stack developer per due anni.', more: 'Per due anni ho lavorato da full stack developer nel team, tra frontend e backend.' },
        { t: 'Stack', chips: ['React', 'Django', 'Python', 'MongoDB'], more: 'React per le interfacce, Django e Python per il backend, MongoDB per i dati.' },
      ] },
    { tag: 'BitPolito', nav: 'Il team', title: 'Formazione e open source', text: 'Lezioni, eventi e codice aperto, tutto intorno a Bitcoin.', tv: 'bitpolito', at: [-3.75, 10.62], link: 'https://bitpolito.it',
      bubbles: [
        { t: 'BitGeneration', more: 'È il ciclo di incontri del team per spiegare Bitcoin a chi parte da zero.' },
        { t: '140+ alumni', more: 'Il team conta circa 50-60 membri attivi e oltre 140 alumni, di facoltà molto diverse.' },
      ] },
  ] },
  { id: 'hcube', nav: 'H-Cube', z: 20.6, color: '#35e0ff', subs: [
    { tag: 'da giugno 2023', title: 'H-Cube', text: 'Spin-off del Politecnico: una patch in tessuto trasforma una maglia sportiva in un sensore.', cam: FACE, prop: [-4.7, 1.9, 15.5],
      bubbles: [
        { t: 'Lead full stack', chips: ['Flutter', 'AWS', 'TypeScript', 'BLE', 'MQTT'], more: 'Seguo il prodotto da un capo all’altro: app, backend su AWS e dashboard.' },
        { t: 'La patch', d: 'Battito, respiro e temperatura.', more: 'La patch si stacca e si sposta da un capo all’altro. Misura battito, variabilità cardiaca, respiro e temperatura mentre l’atleta si allena.', ecg: true },
      ] },
    { tag: 'H-Cube', nav: 'L’app', title: 'L’app per l’atleta', text: 'Flutter, per iOS e Android: si collega alla patch e mostra i dati mentre ti alleni.', tv: 'app', at: [-3.75, 17.0], link: 'https://h3cube.net',
      bubbles: [
        { t: 'Bluetooth', more: 'L’app trova la patch, la collega via Bluetooth Low Energy e ne riceve il segnale in diretta.' },
        { t: 'Firmware OTA', more: 'La patch si aggiorna dal telefono, senza cavi: l’app scarica il firmware e lo invia via Bluetooth.' },
      ] },
    { tag: 'H-Cube', nav: 'La dashboard', title: 'La dashboard del coach', text: 'I dati di tutta la squadra, in tempo reale.', tv: 'dash', at: [-3.8, 18.55], link: 'https://h3cube.net',
      bubbles: [
        { t: 'Tempo reale', flow: ['Patch', 'App', 'MQTT', 'Coach'], more: 'I dati partono dalla patch, passano dall’app e arrivano alla dashboard via MQTT.' },
        { t: 'React', more: 'Interfaccia in React e TypeScript, servizi su AWS.' },
      ] },
  ] },
  { id: 'progetti', nav: 'Progetti', z: 27.2, color: '#ffc24a', door: true, subs: [
    { tag: 'Tre stanze', title: 'I miei progetti', text: 'Uno per stanza. Scorri di lato e ti accompagno dentro.', cam: FACE, prop: [-5, 2.2, 24.9],
      bubbles: [
        { t: 'CluedoLive', d: 'Il Cluedo che si gioca dal vivo.', go: 1 },
        { t: 'Rust', d: 'Condivisione schermo.', go: 2 },
        { t: 'Questo sito', d: 'L’ufficio in cui sei.', go: 3 },
      ] },
    { tag: 'Stanza 1', nav: 'CluedoLive', title: 'CluedoLive', text: 'Un Cluedo dal vivo: ricevi un bersaglio, un’arma e un luogo. Il resto succede nella vita vera.', tv: 'cluedo', at: [-10.05, 27.05], color: '#ffc24a',
      bubbles: [
        { t: 'Come si gioca', more: 'Si crea un gruppo e si invitano gli amici con un codice. All’avvio ognuno riceve un bersaglio, un’arma e un luogo. Servono almeno tre giocatori.' },
        { t: 'La catena', more: 'I giocatori vengono mescolati e messi in cerchio: ognuno insegue il successivo, così nessuno resta senza bersaglio.' },
        { t: 'Stack', chips: ['SvelteKit', 'Supabase', 'Docker', 'Python'], more: 'Interfaccia in SvelteKit, Supabase per accessi e database, un piccolo servizio in Python. Tutto in Docker.' },
      ] },
    { tag: 'Stanza 2', nav: 'Rust', title: 'Screen share in Rust', text: 'Cattura lo schermo e lo trasmette in rete. Progetto di gruppo al Politecnico.', tv: 'rust', at: [-17.2, 27.05], color: '#ff6a4d', link: 'https://github.com/marioleonardo/rust-screenshare', cta: 'Apri il codice',
      bubbles: [
        { t: 'Streaming', flow: ['Cattura', 'H.264', 'TCP'], more: 'Ogni fotogramma viene catturato, compresso in H.264 e inviato via TCP a tutti gli spettatori collegati.' },
        { t: 'Annotazioni', more: 'Chi trasmette può disegnare linee, cerchi e testo sopra lo schermo, e chi guarda li vede in diretta.' },
        { t: 'Stack', chips: ['Rust', 'egui', 'openh264', 'ffmpeg'], more: 'Interfaccia in egui, codifica con openh264, registrazione su file con ffmpeg.' },
      ] },
    { tag: 'Stanza 3', nav: 'Questo sito', title: 'Questo sito', text: 'Un ufficio in tempo reale nel browser. Sullo schermo c’è la pianta: il puntino sei tu.', tv: 'sito', at: [-24.2, 27.05], color: '#ff6fc0', link: 'https://github.com/marioleonardo/portfolio', cta: 'Apri il codice',
      bubbles: [
        { t: 'La luce', more: 'La luce che rimbalza è calcolata prima in Blender. Sole, ombre e riflessi sul pavimento sono in tempo reale.' },
        { t: 'Stack', chips: ['Three.js', 'Blender', 'WebGL', 'Vite'], more: 'Three.js per la scena, Blender per l’ufficio. Nessun video: è tutto disegnato sul momento.' },
      ] },
  ] },
  { id: 'newesis', nav: 'Newesis', z: 35.4, color: '#4aa8ff', subs: [
    { tag: 'Cloud', title: 'Newesis', text: 'Progetta e gestisce infrastrutture cloud e porta il DevOps dentro le aziende.', cam: FACE, prop: [-3.9, 1.4, 33.6], pose: 'indica',
      bubbles: [
        { t: 'Cosa fa', d: 'Servizi gestiti e piattaforme Kubernetes.', more: 'Servizi gestiti per le aziende, dalle macchine virtuali alle piattaforme Kubernetes.' },
        { t: 'Automazione', d: 'Infrastructure as Code.', more: 'L’infrastruttura è scritta come codice: si rivede, si prova e si rilascia in automatico.' },
      ] },
    { tag: 'Newesis', nav: 'Dal commit al cluster', title: 'Dal commit al cluster', text: 'Si salva il codice, il resto parte da solo.', tv: 'cloud', at: [-3.8, 36.12], link: 'https://www.newesis.com',
      bubbles: [
        { t: 'GitOps', flow: ['Git', 'CI', 'Argo CD', 'K8s'], more: 'Git è l’unica fonte: Argo CD confronta il cluster con il repository e lo riallinea.' },
        { t: 'Kubernetes', more: 'Le applicazioni girano in repliche: se una cade, il cluster ne avvia un’altra.' },
      ] },
  ] },
  { id: 'contatti', nav: 'Contatti', z: 37.9, color: '#ff5fa2', subs: [{
    tag: 'Fine del giro', title: 'Lavoriamo insieme?', text: 'Il divano è libero. Raccontami cosa vuoi costruire.', cam: { o: [.35, 1.6, 1.95], l: [-.1, 1.46, 0], f: 36 }, prop: [2.9, .7, 36.4], pose: 'due',
    bubbles: [
      { t: 'LinkedIn', d: 'Il modo più rapido per scrivermi.', href: 'https://www.linkedin.com/in/mario-attrovio/' },
      { t: 'GitHub', d: 'Il codice dei miei progetti.', href: 'https://github.com/marioleonardo' },
    ] }] },
]
