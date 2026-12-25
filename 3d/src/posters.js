import * as THREE from 'three'

// Stampe alle pareti: una per ogni progetto.
const F = '"Avenir Next","Helvetica Neue",Inter,system-ui,sans-serif', TAU = Math.PI * 2
const grain = (x, W, H) => { for (let i = 0; i < W * H / 60; i++) { x.fillStyle = Math.random() < .5 ? '#0001' : '#fff1'; x.fillRect(Math.random() * W, Math.random() * H, 2, 2) } }
const poly = (x, cx, cy, r, n, a = 0) => { x.beginPath(); for (let i = 0; i <= n; i++) x.lineTo(cx + Math.cos(a + i / n * TAU) * r, cy + Math.sin(a + i / n * TAU) * r) }
const ART = {
  btc (x, W, H) { x.strokeStyle = '#f2e3c6'; x.lineWidth = 3; for (let r = 40; r < W; r += 26) { x.beginPath(); x.arc(W / 2, H * .42, r, 0, TAU); x.stroke() } x.fillStyle = '#f7931a'; x.beginPath(); x.arc(W / 2, H * .42, W * .27, 0, TAU); x.fill(); x.fillStyle = '#fff4e0'; x.font = `700 ${W * .36}px ${F}`; x.textAlign = 'center'; x.fillText('₿', W / 2, H * .42 + W * .125) },
  cube (x, W, H) { const r = W * .3, cx = W / 2, cy = H * .4, p = i => [cx + Math.cos(i / 6 * TAU - Math.PI / 2) * r, cy + Math.sin(i / 6 * TAU - Math.PI / 2) * r]; [['#35c9e6', 5, 0, 1], ['#0f6f88', 1, 2, 3], ['#1b98b5', 3, 4, 5]].forEach(([c, ...q]) => { x.fillStyle = c; x.beginPath(); x.moveTo(cx, cy); q.forEach(i => x.lineTo(...p(i))); x.fill() }); x.strokeStyle = '#eafcff'; x.lineWidth = 7; x.beginPath(); for (let i = 0; i <= W; i += 4) { const u = i / W * 3 % 1; x.lineTo(i, H * .74 + (u > .4 && u < .47 ? -70 : u >= .47 && u < .53 ? 34 : 0)) } x.stroke() },
  cluedo (x, W, H) { x.strokeStyle = '#f3dfae'; x.lineWidth = 9; const s = W * .2, o = W * .2, t = H * .16; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i * 3 + j * 5) % 4 ? '#5d1322' : '#b5862f'; x.fillRect(o + i * s, t + j * s, s, s); x.strokeRect(o + i * s, t + j * s, s, s) } x.strokeStyle = '#fff6dc'; x.lineWidth = 16; x.beginPath(); x.arc(W * .56, H * .4, W * .17, 0, TAU); x.stroke(); x.lineWidth = 26; x.lineCap = 'round'; x.beginPath(); x.moveTo(W * .69, H * .5); x.lineTo(W * .84, H * .64); x.stroke() },
  rust (x, W, H) { const cx = W / 2, cy = H * .4; x.fillStyle = '#f0d9c4'; for (let i = 0; i < 16; i++) { x.save(); x.translate(cx, cy); x.rotate(i / 16 * TAU); x.fillRect(-13, -W * .33, 26, 50); x.restore() } x.beginPath(); x.arc(cx, cy, W * .29, 0, TAU); x.fill(); x.fillStyle = '#a3371d'; x.beginPath(); x.arc(cx, cy, W * .21, 0, TAU); x.fill(); x.fillStyle = '#f0d9c4'; x.beginPath(); x.moveTo(cx - W * .07, cy - W * .11); x.lineTo(cx + W * .13, cy); x.lineTo(cx - W * .07, cy + W * .11); x.fill() },
  k8s (x, W, H) { const cx = W / 2, cy = H * .4; x.fillStyle = '#dbe8ff'; poly(x, cx, cy, W * .33, 7, -Math.PI / 2); x.fill(); x.strokeStyle = '#2452b8'; x.lineWidth = 15; x.beginPath(); x.arc(cx, cy, W * .15, 0, TAU); x.stroke(); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU - Math.PI / 2; x.beginPath(); x.moveTo(cx + Math.cos(a) * 26, cy + Math.sin(a) * 26); x.lineTo(cx + Math.cos(a) * W * .23, cy + Math.sin(a) * W * .23); x.stroke() } },
  mole (x, W, H) { x.fillStyle = '#f0a55c'; x.beginPath(); x.arc(W * .5, H * .36, W * .3, 0, TAU); x.fill(); x.fillStyle = '#3a1f3d'; const b = H * .76, c = W / 2; x.fillRect(c - W * .2, b - H * .14, W * .4, H * .14); x.beginPath(); x.moveTo(c - W * .17, b - H * .14); x.quadraticCurveTo(c - W * .13, b - H * .34, c - W * .03, b - H * .4); x.lineTo(c - W * .025, b - H * .5); x.lineTo(c, b - H * .66); x.lineTo(c + W * .025, b - H * .5); x.lineTo(c + W * .03, b - H * .4); x.quadraticCurveTo(c + W * .13, b - H * .34, c + W * .17, b - H * .14); x.fill(); x.fillRect(0, b, W, 12) },
}
const SET = [['mole', '#6b3a5b', 'TORINO'], ['btc', '#7a2d12', 'BITPOLITO'], ['cube', '#0b2c3a', 'H-CUBE'], ['cluedo', '#2f0d18', 'CLUEDOLIVE'], ['rust', '#c4532f', 'RUST SHARE'], ['k8s', '#173a86', 'CLOUD']]
function poster ([art, bg, title], w, h) {
  const W = 512, H = Math.round(W * h / w), c = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = c.getContext('2d')
  x.fillStyle = '#e9e0d0'; x.fillRect(0, 0, W, H); const m = 34; x.save(); x.beginPath(); x.rect(m, m, W - m * 2, H - m * 2); x.clip(); x.fillStyle = bg; x.fillRect(0, 0, W, H)
  const k = Math.min(1, H / 700), aw = W * k; x.translate((W - aw) / 2, 0); x.scale(k, k); ART[art](x, W, H / k); x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#f6ead6'; x.textAlign = 'center'; x.font = `700 44px ${F}`; x.fillText(title, W / 2, H - m - 30); x.restore(); grain(x, W, H)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshPhysicalMaterial({ map: t, color: '#ffffff', roughness: .55, clearcoat: .7, clearcoatRoughness: .12, envMapIntensity: 1.5 }))
}
export function posters (scene) {
  const g = new THREE.Group()
  ;[[-3.4, .95], [-1.9, 1.25], [-.1, .95], [1.5, 1.25], [3.2, .95]].forEach(([x, w], i) => { const m = poster(SET[i], w, 1.2); m.position.set(x, 1.75, 3.94); m.rotation.y = Math.PI; g.add(m) })
  ;[1.2, 2.4].forEach((z, i) => { const m = poster(SET[i ? 1 : 5], .75, 1.05); m.position.set(-4.93, 1.8, z); m.rotation.y = Math.PI / 2; g.add(m) })
  g.traverse(o => { o.receiveShadow = true }); scene.add(g)
}
