// z = metri percorsi nell'ufficio, prop = dove si aggancia il filo, cam = posizione e mira rispetto all'avatar.
export const STOPS = [
  {
    id: 'ciao', nav: 'Ciao', z: 5.4, tag: 'Torino', title: 'Ciao, sono Mario.',
    text: 'Full stack developer. Ti porto a fare un giro tra le cose che ho costruito.',
    cam: { o: [1.3, 1.58, 1.75], l: [-0.16, 1.45, 0], f: 36 }, side: 1, prop: [-4.8, 2.3, 2.6], color: '#ff5fa2',
    bubbles: [
      { t: 'Cosa faccio', d: 'App mobile, web, backend e cloud. Dal Bluetooth al deploy.' },
      { t: 'Politecnico di Torino', d: 'Laurea in ingegneria informatica, poi magistrale in AI e data analysis.' },
    ],
  },
  {
    id: 'bitpolito', nav: 'BitPolito', pose: 'due', z: 11.7, tag: '2021 – 2023', title: 'BitPolito',
    text: 'Il team studentesco del Politecnico dedicato a Bitcoin: formazione, eventi e open source.',
    cam: { o: [1.3, 1.58, 1.75], l: [-0.16, 1.45, 0], f: 36 }, side: 1, prop: [-4.8, 2.25, 8.9], color: '#ff9d3c',
    bubbles: [
      { t: 'Il mio ruolo', d: 'Full stack developer per due anni, tra frontend e backend.' },
      { t: 'Stack', chips: ['React', 'Django', 'Python', 'MongoDB'] },
      { t: 'Il team', d: 'Circa 50 membri attivi e oltre 140 alumni.' },
    ],
  },
  {
    id: 'hcube', nav: 'H-Cube', z: 20.1, tag: 'da giugno 2023', title: 'H-Cube',
    text: 'Spin-off del Politecnico: una patch in tessuto trasforma una maglia sportiva in un sensore.',
    cam: { o: [1.3, 1.58, 1.75], l: [-0.16, 1.45, 0], f: 36 }, side: 1, prop: [-4.7, 1.9, 19.0], color: '#35e0ff',
    bubbles: [
      { t: 'App Flutter', d: 'iOS e Android: patch Bluetooth, grafici live, aggiornamento firmware OTA.' },
      { t: 'Dashboard coach', d: 'React + MQTT: i dati degli atleti in tempo reale.', ecg: true },
      { t: 'Lead full stack', chips: ['Flutter', 'AWS', 'TypeScript', 'BLE', 'MQTT'] },
    ],
  },
  {
    id: 'cluedo', nav: 'Cluedo', pose: 'due', z: 24.4, tag: 'Progetto', title: 'CluedoLive',
    text: 'Cluedo multiplayer in tempo reale: ognuno dal suo schermo, stesso tavolo.',
    cam: { o: [-1.45, 1.58, 1.75], l: [-.12, 1.45, 0], f: 36 }, side: 1, prop: [2.9, 1.0, 19.3], color: '#ffc24a',
    bubbles: [
      { t: 'Realtime', d: 'Mosse e carte sincronizzate tra tutti i giocatori.' },
      { t: 'Niente spie', d: 'Le regole di accesso stanno nel database: vedi solo le tue carte.' },
      { t: 'Stack', chips: ['SvelteKit', 'Supabase', 'Docker', 'Python'] },
    ],
  },
  {
    id: 'rust', nav: 'Rust', pose: 'alto', z: 28.4, tag: 'Progetto', title: 'Screen share in Rust',
    text: 'Cattura lo schermo e lo trasmette in rete. Progetto di gruppo al Politecnico.',
    cam: { o: [1.3, 1.58, 1.75], l: [-0.16, 1.45, 0], f: 36 }, side: 1, prop: [-4.8, 1.7, 24.6], color: '#ff6a4d',
    bubbles: [
      { t: 'Streaming', d: 'Codifica H.264 e trasmissione via TCP.' },
      { t: 'Annotazioni live', d: 'Linee, cerchi e testo disegnati sopra lo stream.' },
      { t: 'Stack', chips: ['Rust', 'egui', 'openh264', 'ffmpeg'] },
    ],
  },
  {
    id: 'newesis', nav: 'Newesis', pose: 'indica', z: 36.0, tag: 'Cloud', title: 'Newesis',
    text: 'Progetta e gestisce infrastrutture cloud e porta il DevOps dentro le aziende.',
    cam: { o: [1.3, 1.58, 1.75], l: [-0.16, 1.45, 0], f: 36 }, side: 1, prop: [-3.9, 1.4, 33.6], color: '#4aa8ff',
    bubbles: [
      { t: 'Cosa fa l’azienda', d: 'Servizi gestiti, dalle macchine virtuali alle piattaforme Kubernetes.' },
      { t: 'Dal commit al cluster', flow: ['Git', 'CI', 'Argo CD', 'K8s'] },
      { t: 'Automazione', d: 'Infrastructure as Code e deployment automatici.' },
    ],
  },
  {
    id: 'contatti', nav: 'Contatti', pose: 'due', z: 37.7, tag: 'Fine del giro', title: 'Lavoriamo insieme?',
    text: 'Il divano è libero. Raccontami cosa vuoi costruire.',
    cam: { o: [.35, 1.6, 1.95], l: [-0.1, 1.46, 0], f: 36 }, side: 1, prop: [2.9, .7, 36.4], color: '#ff5fa2',
    bubbles: [
      { t: 'LinkedIn', d: 'Il modo più rapido per scrivermi.', href: 'https://www.linkedin.com/in/mario-attrovio/' },
      { t: 'GitHub', d: 'Il codice dei miei progetti.', href: 'https://github.com/marioleonardo' },
    ],
  },
]
