import * as THREE from 'three'
import { TVS } from './content.js'
import { textPlane } from './office.js'

// Cosa si vede sugli schermi. I dati sono dimostrativi.
const F = '"Avenir Next","Segoe UI",Inter,system-ui,sans-serif', M = 'ui-monospace,Menlo,Consolas,monospace', TAU = Math.PI * 2
const box = (x, a, b, w, h, r, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill() }
const txt = (x, s, a, b, c, f, al = 'left') => { x.fillStyle = c; x.font = f; x.textAlign = al; x.fillText(s, a, b); x.textAlign = 'left' }
const bg = (x, W, H, a, b) => { const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, W, H) }
const beat = u => u > .4 && u < .44 ? -1 : u >= .44 && u < .49 ? .55 : Math.sin(u * TAU) * .08
const wave = (x, a, y, w, h, t, c, lw = 4) => { x.strokeStyle = c; x.lineWidth = lw; x.lineJoin = 'round'; x.beginPath(); for (let i = 0; i <= w; i += 3) x.lineTo(a + i, y + beat((i / 150 + t * 1.3) % 1) * h); x.stroke() }

const code = ['fn main() {', '  let frame = capture();', '  let h264 = encoder.encode(&frame);', '  let pkt = Packet::new(h264);', '  stream.write_all(&pkt)?;', '}']
const DRAW = {
  bitpolito (x, W, H, t) {
    bg(x, W, H, '#1d0f06', '#43200a'); x.fillStyle = '#f7931a'; x.beginPath(); x.arc(118, 118, 52, 0, TAU); x.fill(); txt(x, '₿', 118, 142, '#fff', `700 70px ${F}`, 'center')
    txt(x, 'BitPolito', 200, 112, '#fff', `700 62px ${F}`); txt(x, 'Politecnico di Torino', 202, 156, '#ffc58a', `30px ${F}`)
    const s = t * 60 % 250
    for (let i = -1; i < 6; i++) { const a = 60 + i * 250 + s - 0, n = 6 - i + Math.floor(t * 60 / 250); box(x, a, 262, 190, 150, 20, i < 0 ? '#f7931a' : '#6b3410'); x.fillStyle = '#ffb560'; x.fillRect(a + 190, 332, 60, 8); txt(x, '#' + (840 + n), a + 95, 326, '#fff', `600 34px ${M}`, 'center'); for (let k = 0; k < 3; k++) { x.fillStyle = '#ffffff44'; x.fillRect(a + 34, 350 + k * 16, 60 + (n * 37 + k * 29) % 62, 7) } }
    ;['Formazione', 'Eventi', 'Open source'].forEach((s, i) => { box(x, 60 + i * 396, 500, 366, 130, 24, '#ffffff14'); txt(x, s, 60 + i * 396 + 183, 580, '#fff', `600 42px ${F}`, 'center') })
  },
  app (x, W, H, t) {
    bg(x, W, H, '#06141c', '#0c3340'); txt(x, '9:41', 40, 56, '#fff', `600 26px ${F}`); txt(x, 'Allenamento', 40, 136, '#fff', `700 50px ${F}`)
    box(x, 40, 164, 262, 48, 24, '#35e0ff2e'); x.fillStyle = '#5dffb0'; x.beginPath(); x.arc(66, 188, 8 + 2 * Math.sin(t * 5), 0, TAU); x.fill(); txt(x, 'Patch collegata', 88, 197, '#d8faff', `24px ${F}`)
    const b = 142 + Math.sin(t) * 4 | 0; x.lineWidth = 22; x.lineCap = 'round'; x.strokeStyle = '#ffffff18'; x.beginPath(); x.arc(270, 430, 158, 2.3, 7.12); x.stroke(); x.strokeStyle = '#35e0ff'; x.beginPath(); x.arc(270, 430, 158, 2.3, 2.3 + 4.82 * (b - 60) / 130); x.stroke(); x.lineCap = 'butt'
    txt(x, b, 270, 450, '#fff', `700 116px ${F}`, 'center'); txt(x, 'battiti al minuto', 270, 500, '#9fd6e4', `26px ${F}`, 'center')
    box(x, 40, 640, 460, 150, 26, '#ffffff12'); wave(x, 60, 716, 420, 52, t, '#35e0ff')
    ;[['Respiro', (17 + Math.sin(t * .5)).toFixed(0), '/min'], ['Temperatura', (37.4 + Math.sin(t * .4) * .1).toFixed(1), '°C']].forEach(([a, v, u], i) => { box(x, 40 + i * 236, 812, 224, 128, 26, '#ffffff12'); txt(x, a, 62 + i * 236, 852, '#9fd6e4', `23px ${F}`); txt(x, v, 62 + i * 236, 912, '#fff', `700 50px ${F}`); txt(x, u, 172 + i * 236, 912, '#9fd6e4', `22px ${F}`) })
    const p = Math.min(1, t * .09 % 1.25); box(x, 40, 964, 460, 104, 26, '#ffffff12'); txt(x, p < 1 ? 'Aggiorno la patch…' : 'Patch aggiornata', 62, 1006, '#fff', `24px ${F}`); box(x, 62, 1028, 416, 12, 6, '#ffffff22'); box(x, 62, 1028, Math.max(12, 416 * p), 12, 6, '#5dffb0')
  },
  dash (x, W, H, t) {
    bg(x, W, H, '#07131d', '#0a2230'); txt(x, 'Squadra, dal vivo', 40, 82, '#fff', `700 46px ${F}`); txt(x, 'demo · dati simulati', 40, 120, '#35e0ff', `25px ${F}`)
    wave(x, 40, 226, W - 80, 66, t, '#35e0ff', 5)
    for (let i = 0; i < 6; i++) { const y = 316 + i * 76, v = 118 + i * 9 + Math.sin(t * .8 + i * 2) * 6 | 0, hot = v > 158; box(x, 40, y, W - 80, 64, 16, '#ffffff10'); box(x, 56, y + 12, 40, 40, 20, ['#35e0ff', '#ff9d3c', '#ff5fa2', '#5dffb0', '#c9b8ff', '#ffc24a'][i]); txt(x, 'Atleta ' + (i + 1), 114, y + 43, '#e8fbff', `28px ${F}`); box(x, 270, y + 27, 220, 11, 5, '#ffffff1c'); box(x, 270, y + 27, 220 * (v - 90) / 100, 11, 5, hot ? '#ff6a4d' : '#35e0ff'); txt(x, v, 592, y + 44, hot ? '#ff9a80' : '#fff', `700 32px ${F}`, 'right') }
    for (let i = 0; i < 16; i++) { const h = 24 + 74 * Math.abs(Math.sin(i * 1.7 + t * .3)); box(x, 42 + i * 36.5, 900 - h, 25, h, 6, i % 4 ? '#1f7f98' : '#35e0ff') }
  },
  cluedo (x, W, H, t) {
    bg(x, W, H, '#1a0a10', '#3b0f1c'); txt(x, 'CluedoLive', 56, 104, '#ffe2a6', `700 66px ${F}`); txt(x, 'partita dimostrativa', 58, 146, '#d8a5a5', `28px ${F}`)
    // la catena: ognuno insegue il successivo
    const cx = 930, cy = 370, n = 7, R = 236, out = Math.floor(t / 4) % n, P = i => { const a = i / n * TAU - 1.57; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R] }
    for (let i = 0; i < n; i++) { const [a, b] = P(i), [c, d] = P(i + 1), k = (t * .5 + i * .13) % 1; x.strokeStyle = '#ffc24a55'; x.lineWidth = 4; x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); x.fillStyle = '#ffc24a'; x.beginPath(); x.arc(a + (c - a) * k, b + (d - b) * k, 7, 0, TAU); x.fill() }
    for (let i = 0; i < n; i++) { const [a, b] = P(i), o = i === out; x.fillStyle = o ? '#4a2029' : ['#e0505a', '#4f8fd0', '#e8b84a', '#4fae7b', '#b57adf', '#e88a4a', '#d9d2c4'][i]; x.beginPath(); x.arc(a, b, 40, 0, TAU); x.fill(); txt(x, 'ABCDEFG'[i], a, b + 13, o ? '#8d5560' : '#1a0a10', `700 38px ${F}`, 'center'); if (o) { x.strokeStyle = '#ff5a5a'; x.lineWidth = 8; x.beginPath(); x.moveTo(a - 30, b - 30); x.lineTo(a + 30, b + 30); x.moveTo(a + 30, b - 30); x.lineTo(a - 30, b + 30); x.stroke() } }
    txt(x, 'In gioco', cx, cy - 4, '#d8a5a5', `28px ${F}`, 'center'); txt(x, n - 1, cx, cy + 60, '#fff', `700 66px ${F}`, 'center')
    const m = Math.floor(t / 4) % 4; [['Bersaglio', ['Giocatore C', 'Giocatore F', 'Giocatore A', 'Giocatore D'][m]], ['Arma', ['Cucchiaio', 'Ombrello', 'Calzino', 'Banana'][m]], ['Luogo', ['Cucina', 'Ascensore', 'Biblioteca', 'Terrazza'][m]]].forEach(([a, b], i) => { box(x, 56, 200 + i * 148, 520, 126, 22, '#ffffff12'); txt(x, a, 84, 246 + i * 148, '#ffc24a', `26px ${F}`); txt(x, b, 84, 298 + i * 148, '#fff', `700 44px ${F}`) })
  },
  rust (x, W, H, t) {
    x.fillStyle = '#120c10'; x.fillRect(0, 0, W, H); const f = t * 2 | 0; box(x, 1080, 40, 150, 50, 25, '#e0342b'); txt(x, 'LIVE', 1155, 76, '#fff', `700 30px ${F}`, 'center')
    code.forEach((l, i) => txt(x, l, 60, 124 + i * 66, i === f % 6 ? '#ffb29c' : '#cbbac6', `37px ${M}`))
    ;['Cattura', 'H.264', 'TCP', 'Chi guarda'].forEach((s, i) => { box(x, 60 + i * 300, 560, 230, 90, 20, '#ff6a4d2e'); txt(x, s, 175 + i * 300, 617, '#fff', `600 34px ${F}`, 'center'); if (i < 3) for (let k = 0; k < 3; k++) { const u = (t * .9 + k / 3) % 1; x.fillStyle = `rgba(255,150,120,${Math.sin(u * 3.14)})`; x.fillRect(292 + i * 300 + u * 56, 600, 14, 10) } })
    x.strokeStyle = '#ffd23c'; x.lineWidth = 8; const a = Math.min(1, t * .35 % 1.6); x.beginPath(); x.ellipse(450, 244, 350, 46, -.03, 0, 6.3 * a); x.stroke(); if (a >= 1) txt(x, 'qui si comprime', 850, 236, '#ffd23c', `italic 40px ${F}`)
  },
  sito (x, W, H, t, st) {
    bg(x, W, H, '#150a1e', '#3a1238'); txt(x, 'Sei qui', 56, 100, '#fff', `700 60px ${F}`); txt(x, 'pianta in tempo reale', 58, 142, '#ff9fd4', `28px ${F}`)
    const X = z => 70 + (z + 4) * 25.6, Y = a => 300 - a * 13, L = (c, w) => { x.strokeStyle = c; x.lineWidth = w }
    x.globalAlpha = .22; L('#ff9fd4', 1); for (let i = 0; i < W; i += 40) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke() } for (let i = 0; i < H; i += 40) { x.beginPath(); x.moveTo(0, i); x.lineTo(W, i); x.stroke() } x.globalAlpha = 1
    L('#ffd0ea', 5); x.strokeRect(X(-4), Y(5), 44 * 25.6, 130); for (const [a, b] of [[-5.2, -12.2], [-12.2, -19.2], [-19.2, -26.2]]) { x.fillStyle = '#ff6fc01f'; x.fillRect(X(21.5), Y(a), 6.7 * 25.6, 91); x.strokeRect(X(21.5), Y(a), 6.7 * 25.6, 91) } x.fillStyle = '#2b0f31'; for (const a of [-5.1, -12.2, -19.2]) x.fillRect(X(23.4), Y(a) - 6, 77, 12)
    for (const v of Object.values(TVS)) { x.fillStyle = '#35e0ff'; v.n[0] ? x.fillRect(X(v.c[2] - v.w / 2), Y(-4.6), v.w * 25.6, 7) : x.fillRect(X(28) - 6, Y(v.c[0] + v.w / 2), 7, v.w * 13) }
    const a = X(st.z), b = Y(st.x), r = 14 + 10 * (t % 1); x.fillStyle = `rgba(255,111,192,${.6 - .55 * (t % 1)})`; x.beginPath(); x.arc(a, b, r * 1.6, 0, TAU); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(a, b, 11, 0, TAU); x.fill()
    ;['7 schermi', '4 stanze', '0 video'].forEach((s, i) => txt(x, s, 60, 480 + i * 62, '#fff', `600 42px ${F}`))
  },
  cloud (x, W, H, t) {
    bg(x, W, H, '#061225', '#0c2d5c'); txt(x, 'Dal commit al cluster', 56, 104, '#fff', `700 58px ${F}`); txt(x, 'demo', 58, 146, '#8fc4ff', `28px ${F}`)
    const u = t * .22 % 1.2, S = ['Git', 'CI', 'Argo CD', 'K8s']; S.forEach((s, i) => { const on = u > i / 4 && u < 1.1; box(x, 56 + i * 304, 210, 236, 120, 24, on ? '#2f7fe0' : '#ffffff14'); txt(x, s, 174 + i * 304, 284, '#fff', `700 42px ${F}`, 'center'); if (i < 3) { x.strokeStyle = '#8fc4ff88'; x.lineWidth = 5; x.beginPath(); x.moveTo(296 + i * 304, 270); x.lineTo(356 + i * 304, 270); x.stroke(); const k = (u - (i + .6) / 4) * 8; if (k > 0 && k < 1) { x.fillStyle = '#fff'; x.beginPath(); x.arc(296 + i * 304 + k * 60, 270, 10, 0, TAU); x.fill() } } })
    for (let i = 0; i < 24; i++) { const a = 120 + (i % 12) * 94.5, b = 456 + (i / 12 | 0) * 118 + (i % 2) * 20, nw = u > .8 + (i % 12) * .02; x.fillStyle = nw ? '#5dffb0' : '#2f6fc0'; x.beginPath(); for (let k = 0; k < 6; k++) x.lineTo(a + Math.cos(k / 6 * TAU) * 42, b + Math.sin(k / 6 * TAU) * 42); x.fill(); txt(x, nw ? 'v2' : 'v1', a, b + 11, '#04101f', `700 28px ${F}`, 'center') }
  },
}

export function buildScreens (scene) {
  const out = {}
  for (const [id, v] of Object.entries(TVS)) {
    const m = textPlane((x, W, H, t, st) => { x.setTransform(1, 0, 0, 1, 0, 0); DRAW[id](x, W, H, t || 0, st || { x: 0, z: 0 }) }, v.w, v.h, ...v.px, 1.0)
    m.position.set(v.c[0], v.c[1], -v.c[2]); m.rotation.y = v.n[0] ? Math.PI / 2 : 0; m.material.transparent = false; m.material.depthWrite = true; m.userData.tv = id; scene.add(m); m.updateMatrixWorld(true)
    out[id] = { ...v, id, mesh: m, C: new THREE.Vector3(v.c[0], v.c[1], -v.c[2]), N: new THREE.Vector3(v.n[0], 0, -v.n[1]), R: v.n[0] ? new THREE.Vector3(0, 0, -1) : new THREE.Vector3(1, 0, 0) }
  }
  return out
}
