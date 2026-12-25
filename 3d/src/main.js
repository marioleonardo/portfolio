import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js'
import { Effect, EffectComposer, RenderPass, EffectPass, BloomEffect, VignetteEffect, NoiseEffect, ToneMappingEffect, ToneMappingMode, SMAAEffect, DepthOfFieldEffect, BlendFunction } from 'postprocessing'
import { N8AOPostPass } from 'n8ao'
import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js'
import { posters } from './posters.js'
import { ROWS } from './content.js'
import { buildPath, lane } from './path.js'
import { buildScreens } from './screens.js'
import { buildOffice, floorMirror, skyline, textPlane } from './office.js'
import { buildVoce } from './voce.js'
import { buildAvatar } from './avatar.js'

const $ = s => document.querySelector(s), qs = new URLSearchParams(location.search), small = Math.min(innerWidth, innerHeight) < 600, low = qs.has('low')
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, touch = matchMedia('(pointer:coarse)').matches
const portrait = () => innerWidth / innerHeight < .8, ss = THREE.MathUtils.smoothstep, mixf = THREE.MathUtils.lerp

// ---- testi, nuvolette e comandi
const story = $('#story'), nav = $('#nav'), wires = $('#wires'), NS = 'http://www.w3.org/2000/svg', sub = ROWS.map(() => 0)
const chips = b => b.chips ? `<span class="chips">${b.chips.map(c => `<u>${c}</u>`).join('')}</span>` : '', flow = b => b.flow ? `<span class="flow">${b.flow.map(c => `<u>${c}</u>`).join('<i></i>')}</span>` : ''
const svg = (t, c, col) => { const p = document.createElementNS(NS, t); p.setAttribute('class', c); p.style.setProperty('--w', col); p.style.opacity = 0; wires.append(p); return p }
const all = []
const secs = ROWS.map((r, i) => {
  const el = document.createElement('section'); el.id = r.id; el.innerHTML = r.subs.map((s, k) => `<em>${s.tag}</em><h${k ? 3 : 2}>${s.title}</h${k ? 3 : 2}><p>${s.text}</p><ul>${s.bubbles.filter(b => b.go === undefined).map(b => `<li>${b.href ? `<a href="${b.href}">${b.t}</a>` : `<b>${b.t}</b>`}: ${b.more || b.d}</li>`).join('')}</ul>${s.link ? `<p><a href="${s.link}">${s.cta || 'Apri il sito'}</a></p>` : ''}`).join(''); story.append(el)
  const a = Object.assign(document.createElement('a'), { textContent: r.nav, href: '#' + r.id, ariaLabel: r.nav }); a.onclick = ev => { ev.preventDefault(); zoomTo(null); sub[i] = 0; scrollTo({ top: stopScroll(i), behavior: touch ? 'instant' : 'smooth' }) }; nav.append(a)
  r.subs.forEach((s, k) => {
    s.row = i; s.k = k; s.color ||= r.color; all.push(s)
    s.els = s.bubbles.map(b => {
      const d = document.createElement(b.href ? 'a' : 'button'); d.className = 'b' + (s.tv ? ' pill' : '') + (b.go !== undefined ? ' go' : ''); d.style.setProperty('--c', s.color); d.style.visibility = 'hidden'
      if (b.href) { d.href = b.href; d.target = '_blank'; d.rel = 'noopener' } else d.onclick = () => b.go !== undefined ? room(b.go) : card(b, s)
      d.dataset.i = s.bubbles.indexOf(b); d.innerHTML = `<b>${b.t}</b>` + (b.d ? `<span>${b.d}</span>` : '') + chips(b) + flow(b); $('#bubbles').append(d)
      return { d, w: [svg('path', '', s.color), svg('path', 'p', s.color)], c: (c => (c.setAttribute('r', 4), c))(svg('circle', '', s.color)), k: 0, x: 0, y: 0 }
    })
    s.hub = [svg('path', '', s.color), svg('path', 'p', s.color)]
  })
  return el
})
const stopScroll = i => secs[i].offsetTop + (i ? innerHeight * .3 : 0)
const at = () => { let i = 0; while (i < ROWS.length - 1 && scrollY >= stopScroll(i + 1) - innerHeight * .15) i++; return i }
let entrato = false, T0 = 0, voce = null, row = 0, zoom = null, shown = null, moved = 0
const cur = () => ROWS[row].subs[sub[row]]
function room (k) { const n = THREE.MathUtils.clamp(k, 0, ROWS[row].subs.length - 1); zoomTo(null); if (n === sub[row]) return; voce?.parti(n > sub[row] ? 'lato' : 'indietro'); sub[row] = n; moved = performance.now(); if (Math.abs(scrollY - stopScroll(row)) > innerHeight * .3) scrollTo({ top: stopScroll(row), behavior: touch ? 'instant' : 'smooth' }) }
$('#prev').onclick = () => room(sub[row] - 1); $('#next').onclick = () => room(sub[row] + 1)

// scheda con i dettagli
const dlg = $('#card')
function card (b, s) { dlg.style.setProperty('--c', s.color); dlg.querySelector('h3').textContent = b.t; $('#body').innerHTML = `<p>${b.more || b.d}</p>` + (b.ecg ? '<svg class="ecg" viewBox="0 0 220 34" preserveAspectRatio="none"><path d="M0 20h38l5-5 5 5h9l4-17 6 28 5-11h40l5-5 5 5h9l4-17 6 28 5-11h34l5-5 5 5h9l4-17 6 28 5-11h10"/></svg>' : '') + flow(b) + chips(b); dlg.showModal(); voce?.scheda(s, s.bubbles.indexOf(b)) }
dlg.addEventListener('close', () => voce?.chiudi())
$('#x').onclick = () => dlg.close(); dlg.onclick = e => { if (e.target === dlg) dlg.close() }

// schermi: un tocco avvicina, il secondo porta al link
function zoomTo (id) {
  if (zoom === id) return; zoom = id; document.body.classList.toggle('zoom', !!id); $('#tvbar').classList.toggle('on', !!id)
  if (id) { const s = cur(), o = $('#open'); o.style.display = s.link ? '' : 'none'; o.href = s.link || '#'; o.textContent = s.cta || 'Apri il sito'; zoomY = scrollY; voce?.schermo(!!s.link) }
}
let zoomY = 0, rectOf = () => [innerWidth * .3, innerHeight * .3, innerWidth * .4, innerHeight * .3]
const jump = $('#jump')
let fuori = false; addEventListener('focus', () => { if (fuori) { fuori = false; voce?.torna() } })
function leave (url) {
  voce?.link(); fuori = true
  const [x, y, w, h] = rectOf(), full = { left: '0px', top: '0px', width: innerWidth + 'px', height: innerHeight + 'px', borderRadius: '0px', opacity: 1 }
  jump.style.setProperty('--c', cur().color); jump.firstChild.textContent = new URL(url).hostname.replace('www.', ''); jump.style.visibility = 'visible'
  jump.animate([{ left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', opacity: 0 }, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', opacity: 1, offset: .25 }, full], { duration: calm ? 1 : 720, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).onfinish = () => {
    const w = window.open(url, '_blank'); if (w) w.opener = null; else location.href = url
    setTimeout(() => { jump.getAnimations().forEach(a => a.cancel()); jump.style.visibility = 'hidden' }, 900)
  }
}
$('#look').onclick = () => zoomTo(cur().tv); $('#back').onclick = () => zoomTo(null); $('#open').onclick = e => { e.preventDefault(); leave($('#open').href) }

// di lato: trackpad, dito, frecce
let ax = 0, coolX = 0, t0 = null
addEventListener('wheel', e => { const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX; if (Math.abs(dx) <= Math.abs(e.deltaY) * (e.shiftKey ? 0 : 1.2)) { ax = 0; return } e.preventDefault(); if (performance.now() < coolX || dlg.open) return; ax += dx; if (Math.abs(ax) > 50) { room(sub[row] + Math.sign(ax)); ax = 0; coolX = performance.now() + 900 } }, { passive: false })
// dito: una passata = una tappa (o una stanza), senza inerzia; il testo segue il dito e fa capire che la presa c'e'
let ts = 0, dir = null, lastStep = 0
const libero = () => dlg.open || document.body.classList.contains('flat')
const segui = (x, y) => { const c = $('#cap'); c.style.translate = x || y ? `${x}px ${y}px` : ''; c.style.transitionProperty = x || y ? 'opacity' : '' }
function tappa (d) { const n = THREE.MathUtils.clamp(row + d, 0, ROWS.length - 1); if (n !== row) scrollTo({ top: stopScroll(n), behavior: 'instant' }) }
addEventListener('touchstart', e => { t0 = !libero() && e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; ts = performance.now(); dir = null }, { passive: true })
addEventListener('touchmove', e => {
  if (libero()) return; if (e.cancelable) e.preventDefault(); if (!t0 || e.touches.length > 1) { t0 = null; segui(0, 0); return }
  const dx = e.touches[0].clientX - t0[0], dy = e.touches[0].clientY - t0[1]; if (!dir && Math.hypot(dx, dy) > 9) dir = Math.abs(dx) > Math.abs(dy) * 1.1 ? 'x' : 'y'
  const m = v => Math.sign(v) * 46 * (1 - Math.exp(-Math.abs(v) / 110)); if (dir && !zoom) segui(dir === 'x' ? m(dx) : 0, dir === 'y' ? m(dy) : 0)
}, { passive: false })
addEventListener('touchend', e => {
  segui(0, 0); if (!t0) return; const c = e.changedTouches[0], ax = Math.abs(c.clientX - t0[0]), ay = Math.abs(c.clientY - t0[1]); dir ||= Math.hypot(ax, ay) > 9 ? ax > ay * 1.1 ? 'x' : 'y' : null; if (!dir) return; const v = dir === 'x' ? c.clientX - t0[0] : c.clientY - t0[1], svelto = Math.abs(v) / Math.max(1, performance.now() - ts) > .35; t0 = null
  if (Math.abs(v) < (svelto ? 18 : 46) || performance.now() - lastStep < 280) return; lastStep = performance.now()
  if (zoom) return zoomTo(null); dir === 'x' ? room(sub[row] - Math.sign(v)) : tappa(-Math.sign(v))
}, { passive: true })
addEventListener('touchcancel', () => { t0 = null; segui(0, 0) }, { passive: true })
addEventListener('keydown', e => { if (dlg.open) return; if (e.key === 'ArrowRight') room(sub[row] + 1); else if (e.key === 'ArrowLeft') room(sub[row] - 1); else if (e.key === 'Escape') zoomTo(null) })
// se ci si ferma a meta' strada, si completa il passo da soli
let idle = 0; addEventListener('scroll', () => { if (zoom && Math.abs(scrollY - zoomY) > 40) zoomTo(null); clearTimeout(idle); idle = setTimeout(() => { const i = at(), y = scrollY, a = stopScroll(i) + innerHeight * .35; if (i < ROWS.length - 1 && y > a) { const b = stopScroll(i + 1); scrollTo({ top: y - a > (b - a) * .3 ? b : stopScroll(i), behavior: calm ? 'auto' : 'smooth' }) } }, touch ? 260 : 420) }, { passive: true })

// ---- renderer
let renderer
try { renderer = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: qs.has('shot') }) } catch (err) { fail(err); throw err }
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.setPixelRatio(low ? 1 : Math.min(devicePixelRatio, small ? 1.6 : 1.75))
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(34, 1, .05, 200); scene.fog = new THREE.FogExp2('#c98a78', .0045)

let immagini = 0; const mgr = new THREE.LoadingManager(); mgr.onProgress = (u, a, b) => { immagini = a / b; barra() }
const B = f => window.__A?.[f] || import.meta.env.BASE_URL + f, tl = new THREE.TextureLoader(mgr)
const tex = (f, srgb) => tl.loadAsync(B(f)).then(t => { t.flipY = false; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t })
// file pesanti: compressi in build (.pak), con avanzamento sui byte veri
const PESO = { 'avatar.glb': 2.56, 'office.bin': 1.61, 'hair.bin': 2.76, 'probe.hdr': .82 }, fatto = {}
const barra = () => { const a = Object.keys(PESO).reduce((t, k) => t + PESO[k] * (fatto[k] || 0), 0); $('#bar').style.transform = `scaleX(${.92 * a / 7.75 + .08 * immagini})` }
const bin = async f => {
  const pak = import.meta.env.PROD, r = await fetch(B(f + (pak ? '.pak' : ''))); if (!r.ok) throw new Error(f + ' ' + r.status)
  const pz = [], rd = r.body.getReader(); let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; pz.push(value); n += value.length; fatto[f] = Math.min(1, n / PESO[f] / 1e6); barra() } fatto[f] = 1; barra()
  const b = new Blob(pz); if (!pak) return b.arrayBuffer()
  return window.DecompressionStream ? new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : gunzipSync(new Uint8Array(await b.arrayBuffer())).buffer
}
const url = async f => URL.createObjectURL(new Blob([await bin(f)]))
const json = f => fetch(B(f)).then(r => r.json())

async function start () {
  const [gltf, hairB, hairJ, offB, offJ, lm, hdr, head, body, nrm, bodyN, col, bn, eye, lash] = await Promise.all([
    bin('avatar.glb').then(b => new GLTFLoader().parseAsync(b, '')), bin('hair.bin'), json('hair.json'), bin('office.bin'), json('office.json'), tex('lightmap.webp'), url('probe.hdr').then(u => new HDRLoader().loadAsync(u)),
    tex('skin_head.webp', 1), tex('skin_body.webp', 1), tex('skin_nrm.webp'), tex('skin_body_nrm.webp'), tex('rb_col.webp', 1), tex('rb_nrm.webp'), tex('eye.webp', 1), tex('lash.webp', 1)])
  hdr.mapping = THREE.EquirectangularReflectionMapping; const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromEquirectangular(hdr).texture; scene.environmentRotation.y = Math.PI / 2 * (+qs.get('er') || 0)
  const off = buildOffice(offB, offJ, lm, offJ.lm || 6); scene.add(off.group, skyline()); posters(scene); const tvs = buildScreens(scene), P = { x: lane(ROWS[0].z), z: ROWS[0].z }
  const A = buildAvatar(gltf, hairB, hairJ, { head, body, nrm, bodyN, col, bn, eye, lash }, small); scene.add(A.root)

  // sole basso dalle vetrate + riempimenti da set
  const sd = new THREE.Vector3(...offJ.sun), sun = new THREE.DirectionalLight(new THREE.Color(1, .70, .46), 7.2); sun.castShadow = true; sun.shadow.mapSize.setScalar(low ? 2048 : 4096); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 7, bottom: -7, near: 1, far: 40 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .018; sun.shadow.radius = 3; scene.add(sun, sun.target)
  const key = new THREE.SpotLight('#ffeedd', 11, 9, .24, 1, 2), rim = new THREE.SpotLight('#ff4f9a', 3.6, 8, .8, 1, 2), fill = new THREE.PointLight('#ffd6bd', 2.6, 6, 2); scene.add(key, key.target, rim, rim.target, fill)

  const mir = floorMirror(off.parts.floor, renderer, scene, A.fine), live = props(scene, A, tvs)
  const comp = new EffectComposer(renderer, { frameBufferType: THREE.HalfFloatType, multisampling: low ? 0 : 4 })
  comp.addPass(new RenderPass(scene, camera))
  if (!low) { const ao = new N8AOPostPass(scene, camera, innerWidth, innerHeight); Object.assign(ao.configuration, { aoRadius: .55, distanceFalloff: .6, intensity: 2.6, halfRes: true, gammaCorrection: false, aoSamples: small ? 8 : 16, denoiseSamples: 6, denoiseRadius: 10 }); ao.configuration.color.set('#1a0d12'); comp.addPass(ao); comp.ao = ao }
  const dof = new DepthOfFieldEffect(camera, { focusDistance: 2.4, focusRange: 2.6, bokehScale: small ? 1.5 : 3, resolutionScale: .6 }); dof.cocMaterial.worldFocusDistance = 2.4
  const blur = low ? null : new EffectPass(camera, dof); if (blur) comp.addPass(blur)
  comp.addPass(new EffectPass(camera, new BloomEffect({ mipmapBlur: true, luminanceThreshold: 1.0, luminanceSmoothing: .35, intensity: .85, radius: .72 }), new ToneMappingEffect({ mode: ToneMappingMode.AGX }), new Grade(), new VignetteEffect({ darkness: .36, offset: .28 })))
  comp.addPass(new EffectPass(camera, new SMAAEffect(), new NoiseEffect({ premultiply: true, blendFunction: BlendFunction.SOFT_LIGHT })))
  comp.passes.at(-1).effects?.[1] && (comp.passes.at(-1).effects[1].blendMode.opacity.value = .13)

  const bv = $('#voce'), voceSu = () => { const on = voce.accendi(); bv.setAttribute('aria-pressed', on); bv.lastChild.textContent = on ? 'Voce attiva' : 'Attiva la voce' }
  const pronta = buildVoce(B, ROWS).then(v => { voce = v; window.__voce = v; if (!v) return; v.arriva(ROWS[0].subs[0]); bv.onclick = voceSu })
  // ingresso: la foto lascia il posto alla scena viva, poi si entra con o senza voce
  const entra = conVoce => { if (entrato) return; entrato = true; $('#load').classList.add('off'); document.documentElement.classList.remove('fermo'); if (voce) { bv.hidden = false; document.body.classList.add('ha-voce'); if (conVoce) voceSu() } }
  const size = () => { const w = innerWidth, h = innerHeight; camera.aspect = w / h; camera.updateProjectionMatrix(); comp.setSize(w, h); const r = renderer.getPixelRatio(); mir.size(w * r, h * r); wires.setAttribute('viewBox', `0 0 ${w} ${h}`) }

  // ---- percorso: scroll e stanze decidono la meta, l'avatar ci cammina
  // sul telefono si mette davanti allo schermo, altrimenti di fianco
  const stand = (s, port) => { const v = tvs[s.tv]; if (!port) return s.at; const o = Math.min(v.w / 2 + .42, Math.max(v.w / 2 - .3, .62)), q = v.C.clone().addScaledVector(v.N, 1.05).addScaledVector(v.R, -o); return [q.x, -q.z] }
  let port = portrait(), path = buildPath(port, stand)
  addEventListener('resize', () => { size(); if (port !== portrait()) { port = portrait(); path = buildPath(port, stand) } if (touch && !libero()) scrollTo({ top: stopScroll(row), behavior: 'instant' }) }); size()
  const S = { r: 0, u: 0, z: ROWS[0].z } // la "carota": un passo avanti lungo il percorso
  const target = () => {
    const y = scrollY, i = at(); if (i !== row) { voce?.parti(Math.abs(i - row) > 1 ? 'salto' : i > row ? 'avanti' : 'indietro'); sub[row] = 0; row = i; zoomTo(null) }
    const a = stopScroll(i) + innerHeight * .35, b = i < ROWS.length - 1 ? stopScroll(i + 1) - innerHeight * .15 : a + 1, t = i < ROWS.length - 1 ? THREE.MathUtils.clamp((y - a) / (b - a), 0, 1) : 0
    return t > 0 ? { r: i, u: 0, z: mixf(ROWS[i].z, ROWS[i + 1].z, t), t } : { r: i, u: path.B[i].at[sub[i]], z: ROWS[i].z, t: 0 }
  }
  let dist = P.z, vel = 0, turn = 0, yaw = Math.PI - .9, course = Math.PI, last = performance.now(), T = 0, bw = 0, zk = 0, nz = 0, sh = 0, hideA = false
  camera.position.set(1, 1.6, -P.z - 1.5); const cp = new THREE.Vector3(), cl = new THREE.Vector3(), p = new THREE.Vector3(), r = new THREE.Vector3(), hand = new THREE.Vector3(), wp = new THREE.Vector3(), aim = new THREE.Vector3(), zp = new THREE.Vector3(), zl = new THREE.Vector3(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3(); let fov = 34, first = true, near = 0, here = 0, st = cur(), ztv = null
  const scr = (v, o) => { o.copy(v).project(camera); o.x = (o.x * .5 + .5) * innerWidth; o.y = (-o.y * .5 + .5) * innerHeight; return o }
  const ang = (a, b) => { let d = (a - b) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d }

  const veil = document.body.appendChild(Object.assign(document.createElement('div'), { ariaHidden: true })); veil.style.cssText = 'position:fixed;inset:0;background:#07040a;opacity:0;pointer-events:none;z-index:2'
  let cut = 0, cutDone = true
  const go = (tg, n) => { for (let i = 0; i < 60 && path.left(S, tg) > 1e-4; i++) { const c = path.point(S); if (Math.hypot(c[0] - P.x, c[1] - P.z) > n) break; path.step(S, tg, .06) } }
  function frame (dt) {
    T += dt; const tg = target(); let c = path.point(S), rem = Math.hypot(c[0] - P.x, c[1] - P.z) + path.left(S, tg)
    // meta lontana: stacco al nero e si riparte a due passi dall'arrivo
    if (cut <= 0 && rem > 13) { cut = .7; cutDone = false }
    if (cut > 0) {
      cut -= dt; if (cut < .35 && !cutDone) { cutDone = true; for (let i = 0; i < 2000 && path.left(S, tg) > 2.2; i++) path.step(S, tg, .05); c = path.point(S);[P.x, P.z] = c; path.step(S, tg, .7); c = path.point(S); rem = 2.2; vel = 1.3; yaw = course = Math.atan2(c[0] - P.x, P.z - c[1]); turn = 0; first = true; bw = ROWS[S.r].door && S.u > .8 ? 1 : 0 }
      veil.style.opacity = Math.max(0, 1 - Math.abs(cut - .35) / .3)
    }
    go(tg, .75); c = path.point(S); const dx = c[0] - P.x, dz = c[1] - P.z, dl = Math.hypot(dx, dz); rem = dl + path.left(S, tg)
    const want = Math.min(rem * 2.2, 1.42 + .38 * ss(rem, 2.5, 6.5)); vel += (want - vel) * (1 - Math.exp(-dt * 5)); if (rem < .012) vel = 0
    if (dl > 1e-4) { const m = Math.min(vel * dt, dl); P.x += dx / dl * m; P.z += dz / dl * m; if (rem > .15) course += ang(Math.atan2(dx, -dz), course) * (1 - Math.exp(-dt * 7)) } dist += vel * dt
    const { x, z } = P, d0 = tg.t > 0 ? Math.min(Math.abs(z - ROWS[tg.r].z), Math.abs(z - ROWS[tg.r + 1].z)) + S.u : rem
    if (tg.t > 0) st = Math.abs(z - ROWS[tg.r].z) < Math.abs(z - ROWS[tg.r + 1].z) ? ROWS[tg.r].subs[0] : ROWS[tg.r + 1].subs[0]; else st = cur()
    near = 1 - ss(d0, .35, 2.4); here = near * (vel < .7 ? 1 : 0); const tv = st.tv && tvs[st.tv]
    A.root.position.set(x, 0, -z)
    // corpo: avanti mentre cammina; da fermo guarda chi osserva, aperto verso lo schermo
    const toCam = Math.atan2(camera.position.x - x, camera.position.z + z), w = ss(vel, .1, .6); let goal = w > .5 ? course : toCam - (tv ? 0 : .22); if (tv && w <= .5) goal = toCam + ang(Math.atan2(tv.C.x - x, tv.C.z + z), toCam) * .34
    const dy = ang(goal, yaw), tr = THREE.MathUtils.clamp(dy * 3.6, -3.1, 3.1); turn += (tr - turn) * (1 - Math.exp(-dt * 7)); yaw += turn * dt; const step = Math.min(.62, Math.abs(turn) * .26) * (Math.abs(dy) > .12 ? 1 : 0); dist += Math.max(0, step - vel) * dt; A.root.rotation.y = yaw
    A.root.rotation.z += (THREE.MathUtils.clamp(-turn * vel * .022, -.05, .05) - A.root.rotation.z) * (1 - Math.exp(-dt * 5)) // si piega in curva

    // camera in cammino: nel corridoio precede, nell'ala segue da dietro e scopre le stanze
    bw += ((ROWS[S.r].door && S.u > .8 ? 1 : 0) - bw) * (1 - Math.exp(-dt * 2.4)); const wide = camera.aspect < .8, k = near * near * (3 - 2 * near), tn = Math.tan(Math.PI / 360 * (wide ? 54 : 38))
    p.set(x + 1.55 + .4 * Math.sin(z * .33), 1.42, -z - 3.5).lerp(hand.set(x + (wide ? 3.3 : 2.8), 1.62, -24.65 - (z - 25) * .35), bw); r.set(x - .25 * (1 - bw), 1.2 + .12 * bw, -z); let f = wide ? 44 : 38
    if (tv) { // avatar e schermo insieme
      const asp = camera.aspect, W = Math.max(2 * 3.4 * tn * asp, wide ? Math.max(2.12, tv.w + .1) : (tv.w + 1.35) / .8), d = Math.min(W / (2 * tn * asp), wide ? 5.6 : 5), Wd = d * 2 * tn * asp, r0 = wide ? tv.w / 2 - Wd / 2 + .03 : tv.w / 2 - .43 * Wd
      wp.copy(tv.C).addScaledVector(tv.N, d).addScaledVector(tv.R, r0 + (wide ? .15 : .55)); wp.y = 1.55; p.lerp(wp, k); wp.copy(tv.C).addScaledVector(tv.R, r0); wp.y = wide ? 1.35 : 1.42; r.lerp(wp, k); f = mixf(f, wide ? 54 : 38, k)
    } else { const s = st.cam; wp.set(x + s.o[0] * (wide ? .8 : 1), s.o[1], -z - s.o[2] * (wide ? 1.32 : 1)); p.lerp(wp, k); wp.set(x + (wide ? s.l[0] * .1 : s.l[0]), wide ? 1.3 : s.l[1], -z); r.lerp(wp, k); const want = p.z, got = Math.max(p.z, -39.7), dd = Math.abs(want + z) / Math.max(.8, Math.abs(got + z)); f = mixf(f, s.f * (wide ? 1.12 : 1) * Math.min(1.45, dd), k) }
    const kk = first ? 1 : 1 - Math.exp(-dt * 3); cp.lerp(p, kk); cl.lerp(r, kk); fov += (f - fov) * kk; if (first) zk = 0; first = false
    if (!entrato) T0 = T; const intro = (entrato && calm) || scrollY > 40 || sub[0] ? 1 : THREE.MathUtils.smootherstep(T - T0, .5, 4.1), ik = 1 - intro // si parte in primo piano
    const ep = e1.copy(ik > 0 ? p.set(x + .62, 1.70, -z - (wide ? 1.15 : .86)).lerp(cp, intro) : cp), el = e2.copy(ik > 0 ? r.set(x - (wide ? 0 : -.12), 1.66, -z).lerp(cl, intro) : cl); let ef = mixf(27, fov, intro)
    // zoom sullo schermo
    if (zoom) ztv = tvs[zoom]; zk += ((zoom ? 1 : 0) - zk) * (1 - Math.exp(-dt * 3.6)); const ze = zk * zk * (3 - 2 * zk)
    if (ztv && zk > .002) { const t2 = Math.tan(20 * Math.PI / 180), d = Math.max(ztv.h / 2 / t2 * (ztv.h > ztv.w ? 1.42 : 1.3), ztv.w / 2 / t2 / camera.aspect * 1.07), dm = Math.min(d, 4.6), zf = 2 * Math.atan(t2 * d / dm) * 180 / Math.PI; zp.copy(ztv.C).addScaledVector(ztv.N, dm); zl.copy(ztv.C); ep.lerp(zp, ze); el.lerp(zl, ze); ef = mixf(ef, zf, ze) }
    hideA = wide && zk > .55
    const hh = calm ? 0 : (.006 + vel * .008) * (1 - ze); camera.position.set(ep.x + Math.sin(T * 1.1) * hh, ep.y + Math.sin(T * 1.7 + 1) * hh, ep.z); if (camera.position.x > -4.5) camera.position.x = Math.min(camera.position.x, 4.5); camera.position.z = Math.max(camera.position.z, -39.8); camera.lookAt(el); camera.fov = ef
    sh += ((wide ? .15 * intro : 0) * (1 - ze) - sh) * (first ? 1 : 1 - Math.exp(-dt * 4)); if (sh > .001) camera.setViewOffset(innerWidth, innerHeight, 0, innerHeight * sh, innerWidth, innerHeight); else if (camera.view?.enabled) camera.clearViewOffset(); camera.updateProjectionMatrix(); camera.updateMatrixWorld()
    A.pixel(2 * Math.tan(ef * Math.PI / 360) / renderer.domElement.height)
    A.update(dt, dist, vel > step ? vel : step, here, camera.position, st.pose || (tv ? 'schermo' : 'base'), tv && here > .5 ? aim.copy(tv.C) : null, voce?.passo(dt))
    // luci da set che seguono la scena; nelle stanze interne il sole non entra
    sun.intensity = 7.2 * (1 - ss(-x, 5.5, 8)); scene.environmentIntensity = 1.12 - .1 * bw; sun.target.position.set(x - .4, .8, -z - 2. * (1 - bw)); sun.position.copy(sun.target.position).addScaledVector(sd, -20)
    const fx = cp.x - x, fz = cp.z + z, fd = Math.max(.01, Math.hypot(fx, fz)); key.position.set(fx, 0, fz).setLength(1.9).add(hand.set(x - .7, 2.45, -z)); key.target.position.set(x, 1.74, -z); rim.position.set(x - 1.4 * fx / fd - .8 * fz / fd, 2.5, -z - 1.4 * fz / fd + .8 * fx / fd); rim.target.position.set(x, 1.4, -z); rim.color.set(st.color); fill.position.set(x + fx * .8, 1.45, -z + fz * .8); key.intensity = 11 + 4 * bw; fill.intensity = (2.8 + 2 * bw) * Math.min(1, fd * fd * .64 / 2.9)
    if (dof.cocMaterial) dof.cocMaterial.worldFocusDistance = mixf(camera.position.distanceTo(hand.set(x, 1.6, -z)), ztv ? camera.position.distanceTo(ztv.C) : 2, ze); dof.cocMaterial.focusRange = mixf(2.6, 7, tv ? near : 0)
    live(T, P); ui(ik > .25 || zoom ? 0 : here, tg.t, dt)
  }

  // ---- didascalia, nuvolette e fili
  const cap = $('#cap'), side = $('#side'), H = new THREE.Vector3(), Q = new THREE.Vector3(), seen = new Set(); let capTop = innerHeight
  function ui (h, t, dt) {
    const W = innerWidth, HH = innerHeight, wide = matchMedia('(max-width:760px),(max-aspect-ratio:4/5)').matches, on = h > .55
    if (st !== shown && !on) cap.classList.remove('on')
    if (on && shown !== st) {
      shown = st; voce?.arriva(st); cap.style.setProperty('--c', st.color); $('#cap em').textContent = st.tag; $('#cap h2').textContent = st.title; $('#cap p').textContent = st.text; cap.classList.toggle('tv', !!st.tv); const R = ROWS[st.row].subs; cap.classList.toggle('solo', R.length < 2)
      $('#dots').innerHTML = R.map((_, i) => `<i class="${i === st.k ? 'on' : ''}"></i>`).join(''); side.style.setProperty('--c', st.color); for (const [b, d] of [['#prev', -1], ['#next', 1]]) { const s = R[st.k + d]; $(b).disabled = !s; if (s) $(b + ' span').textContent = s.nav || ROWS[st.row].nav }
    }
    if (on) { cap.classList.add('on'); capTop = cap.offsetTop } side.classList.toggle('on', on && ROWS[st.row].subs.length > 1 && !zoom)
    if (nz !== st.row || !nav.children[nz].classList.contains('on')) { nav.children[nz].classList.remove('on'); nz = st.row; nav.children[nz].classList.add('on') }
    A.bone.hand_l.getWorldPosition(wp); scr(wp, H)
    if (on) { // posto di ogni nuvoletta
      const E = st.els, n = E.length
      if (wide) { let x = 20, rows = [[]]; for (const o of E) { const bw = o.d.offsetWidth; if (x + bw > W - 46 && rows.at(-1).length) { rows.push([]); x = 20 } o.x = x + bw / 2; rows.at(-1).push(o); x += bw + 8 } rows.forEach((g, i) => g.forEach(o => { o.y = capTop - 34 - (rows.length - 1 - i) * 54 })) }
      else if (st.tv) { const v = tvs[st.tv], tall = v.h > v.w; let tot = E.reduce((a, o) => a + o.d.offsetWidth + 14, -14); wp.copy(v.C); wp.y -= v.h / 2; scr(wp, Q); let x = THREE.MathUtils.clamp(Q.x - tot / 2, W * .37, W - tot - 40); if (tall) x = Math.max(W * .37, W * .95 - tot); for (const o of E) { o.x = x + o.d.offsetWidth / 2; o.y = tall ? HH - 150 : Math.min(Q.y + 52, HH - 150); x += o.d.offsetWidth + 14 } }
      else E.forEach((o, j) => { o.x = W * .5 + Math.min(W * .30, 430) + [0, 46, -14][j]; o.y = HH * (n === 2 ? [.30, .56] : [.24, .45, .65])[j] })
    }
    for (const s of all) {
      const act = s === st && on; if (!act && !seen.has(s)) continue; seen.add(s); let hubK = 0, any = false
      s.els.forEach((o, j) => {
        o.k += ((act ? 1 : 0) - o.k) * (1 - Math.exp(-dt * (act ? 5 - j * 1.1 : 9))); const k = o.k, vis = k > .01; o.d.style.visibility = vis ? '' : 'hidden'; o.d.classList.toggle('live', act); any ||= vis
        o.w[0].style.opacity = k * .8; o.w[1].style.opacity = k; o.c.style.opacity = k; if (!vis) return
        const bw = o.d.offsetWidth, bh = o.d.offsetHeight, fl = calm ? 0 : wide ? .4 : 1, cx = o.x + Math.sin(T * .8 + j * 2) * 4 * fl, cy = o.y + Math.sin(T * 1.05 + j * 1.7) * 6 * fl
        o.d.style.opacity = k; o.d.style.transform = `translate(${cx - bw / 2}px,${cy - bh / 2}px) scale(${.7 + .3 * k})`
        const up = wide || s.tv, ex = up ? cx : cx - bw / 2, ey = up ? cy - bh / 2 : cy, m = (ex - H.x) * .5, d = up ? `M${H.x} ${H.y}C${H.x} ${H.y + 60} ${ex} ${ey - 60} ${ex} ${ey}` : `M${H.x} ${H.y}C${H.x + m} ${H.y} ${ex - m} ${ey + Math.sin(T + j) * 14} ${ex} ${ey}`
        o.w[0].setAttribute('d', d); o.w[1].setAttribute('d', d); const L = Math.hypot(ex - H.x, ey - H.y) * 1.25; o.w[0].style.strokeDasharray = `${L * k} ${L * 2}`; o.w[1].style.strokeDashoffset = -(T * 130 + j * 60) % 184; o.c.setAttribute('cx', ex); o.c.setAttribute('cy', ey); hubK = Math.max(hubK, k)
      })
      if (s.tv) { const v = tvs[s.tv]; wp.copy(v.C).addScaledVector(v.R, -v.w / 2); scr(wp, Q) } else scr(wp.set(s.prop[0], s.prop[1], -s.prop[2]), Q); const ok = hubK > .02 && Q.z < 1 && Q.x > H.x - 30
      s.hub.forEach((o, q) => { o.style.opacity = ok ? hubK * (q ? 1 : .55) : 0; if (ok) { o.setAttribute('d', `M${Q.x} ${Q.y}Q${(Q.x + H.x) / 2} ${Math.max(Q.y, H.y) + (s.tv ? 20 : 70)} ${H.x} ${H.y}`); if (q) o.style.strokeDashoffset = -(T * 150) % 184 } }); if (!any && !act) seen.delete(s)
    }
    const hi = $('#hint'), msg = scrollY < 60 && !sub[0] ? 'Scorri per camminare' : ROWS[st.row].subs.length > 1 && st.k === 0 && on && T - hinted < 9 ? 'Scorri di lato per entrare' : ''; if (msg) hi.firstChild.textContent = msg; hi.lastChild.style.display = scrollY < 60 ? '' : 'none'; hi.style.opacity = msg && (scrollY < 60 || wide) ? 1 : 0; if (!on) hinted = T
  }
  let hinted = 0

  // ---- tocchi sulla scena
  const ray = new THREE.Raycaster(), pt = new THREE.Vector2(), meshes = Object.values(tvs).map(v => v.mesh)
  const pick = e => { pt.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); ray.setFromCamera(pt, camera); const t = ray.intersectObjects(meshes)[0]; if (t && t.distance < 12) return t.object.userData.tv; return ray.ray.distanceToPoint(wp.set(P.x, 1.35, -P.z)) < .36 ? 'io' : null }
  const gl = renderer.domElement
  gl.addEventListener('pointermove', e => { if (!touch) gl.style.cursor = pick(e) ? 'pointer' : '' })
  gl.addEventListener('click', e => { const h = pick(e); if (zoom) { if (h === zoom) { const s = cur(); if (s.link) leave(s.link) } else zoomTo(null); return } if (h === 'io') { voce?.tocca(); return A.hello() }; if (!h) return; const s = all.find(s => s.tv === h); if (s === cur()) zoomTo(h); else if (s.row === row) room(s.k) })
  rectOf = () => { const v = tvs[cur().tv], a = scr(wp.copy(v.C).addScaledVector(v.R, -v.w / 2).setY(v.C.y + v.h / 2), new THREE.Vector3()), b = scr(wp.copy(v.C).addScaledVector(v.R, v.w / 2).setY(v.C.y - v.h / 2), new THREE.Vector3()); return [a.x, a.y, b.x - a.x, b.y - a.y] }

  // qualita' adattiva: se il dispositivo fatica scende la risoluzione, poi lo sfocato
  let acc = 0, cnt = 0
  const tune = dt => { acc += dt; if (++cnt < 50) return; const ms = acc / cnt * 1000; acc = cnt = 0; const r = renderer.getPixelRatio(); if (ms > 24 && r > .7) { renderer.setPixelRatio(Math.max(.7, r * .82)); size() } else if (ms > 24 && blur?.enabled) blur.enabled = false; else if (ms > 24 && comp.ao) comp.ao.enabled = false }
  const draw = dt => { frame(dt); A.root.visible = !hideA; A.lod(5); mir.render(camera); A.lod(camera.position.distanceTo(A.root.position) - .4); comp.render(dt) }
  if (qs.has('shot')) { document.head.append(Object.assign(document.createElement('style'), { textContent: '*{transition:none!important}' })) // per i test: salta a un punto e simula il tempo
    window.__shot = (sec, simFrames, render = true) => { for (let i = 0; i < simFrames; i++) frame(1 / 30); if (render) { A.root.visible = !hideA; mir.render(camera); comp.render(1 / 30) } return { x: +P.x.toFixed(2), z: +P.z.toFixed(2), vel, here, row, sub: sub[row], cam: camera.position.toArray().map(v => +v.toFixed(2)) } }; window.__go = (r, k, z) => { sub[r] = k || 0; row = r; scrollTo(0, stopScroll(r)); zoomTo(null); if (z) zoomTo(ROWS[r].subs[k].tv) }
    window.__step = dt => draw(dt); window.__cam = (o, l, f) => { const a = A.root, m = a.localToWorld(new THREE.Vector3(...o)), t = a.localToWorld(new THREE.Vector3(...l)); camera.position.copy(m); camera.fov = f; camera.updateProjectionMatrix(); camera.lookAt(t); camera.updateMatrixWorld(); dof.cocMaterial.worldFocusDistance = m.distanceTo(t); mir.render(camera); comp.render(.03); comp.render(.03) }; window.__dbg = { scene, camera, A, renderer, sun, key, rim, THREE, comp }; window.__ready = true
  } else renderer.setAnimationLoop(t => { const dt = Math.min(.05, (t - last) / 1000); last = t; if (dt > 0) { draw(dt); tune(dt) } })
  await pronta
  if (qs.has('shot') && !qs.has('ingresso')) entra(false)
  else { $('#load').classList.add('pronto'); const c = $('#con'), z = $('#senza'); c.onclick = () => entra(true); z.onclick = () => entra(false); if (!voce) { c.hidden = true; z.textContent = 'Entra' } ;(voce ? c : z).focus({ preventScroll: true, focusVisible: false }) }
}

// oggetti animati legati ai capitoli
function props (scene, A, tvs) {
  const G = [], add = (m, x, y, z, ry = 0) => { m.position.set(x, y, -z); m.rotation.y = ry; scene.add(m); G.push(m); return m }, R = Math.PI / 2
  add(textPlane((x, W, H) => { x.clearRect(0, 0, W, H); x.textAlign = 'center'; x.lineJoin = 'round'; x.font = '700 150px "Avenir Next","Segoe UI",system-ui,sans-serif'; for (const [b, c, l] of [[46, '#ff2f88', 10], [18, '#ff5fa2', 7], [0, '#ffe3ee', 4]]) { x.shadowBlur = b; x.shadowColor = '#ff2f88'; x.strokeStyle = c; x.lineWidth = l; x.strokeText('Mario Attrovio', W / 2, 190) } }, 4.6, 1.15, 1200, 300, 2.6), -4.93, 2.3, 3.0, R)
  add(textPlane((x, W, H) => { x.clearRect(0, 0, W, H); x.textAlign = 'center'; x.font = '700 330px system-ui,sans-serif'; x.shadowBlur = 40; x.shadowColor = '#ff8a2a'; x.lineWidth = 9; x.strokeStyle = '#ffe2c4'; x.strokeText('₿', W / 2, 370) }, 1.1, 1.1, 512, 512, 2.4), -4.9, 2.25, 8.9, R)
  // maglia smart: stessa camicia dell'avatar, vuota, con patch luminosa
  const src = A.mesh.shirt.geometry, tee = new THREE.Mesh(src, new THREE.MeshPhysicalMaterial({ color: '#0f1a24', roughness: .7, emissive: '#0a4a5c', emissiveIntensity: .9, side: THREE.DoubleSide, sheen: 1, sheenColor: new THREE.Color('#35e0ff'), sheenRoughness: .35 })); tee.castShadow = true; tee.position.set(-3.4, .12, -15.5); tee.scale.setScalar(1.15); scene.add(tee)
  const patch = new THREE.Mesh(new THREE.CapsuleGeometry(.018, .06, 4, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 5, 7) })); patch.rotation.z = R; patch.position.set(0, 1.36, .165); tee.add(patch)
  const rings = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.TorusGeometry(.5, .004, 6, 80), new THREE.MeshBasicMaterial({ color: new THREE.Color(.5, 3, 4), transparent: true })); m.rotation.x = R; m.position.set(-3.4, .3, -15.5); scene.add(m); return m })
  const neon = (s, w, x, y, z, ry, c, c2) => add(textPlane((g, W, H) => { g.clearRect(0, 0, W, H); g.textAlign = 'center'; g.font = '700 130px "Avenir Next","Segoe UI",system-ui,sans-serif'; g.lineJoin = 'round'; for (const [b, k, l] of [[40, c, 9], [16, c, 6], [0, c2, 4]]) { g.shadowBlur = b; g.shadowColor = c; g.strokeStyle = k; g.lineWidth = l; g.strokeText(s, W / 2, 150) } }, w, w * .22, 1000, 220, 2.4), x, y, z, ry)
  neon('Progetti', 2.0, -4.9, 3.02, 24.9, R, '#ffb02e', '#fff0cf'); neon('Rust', 1.6, -12.04, 3.2, 24.9, R, '#ff5a36', '#ffe0d6'); neon('Studio 3D', 1.9, -19.04, 3.2, 24.9, R, '#ff4fb0', '#ffe3f2')
  // sala regia: monitor laterali
  const mon = textPlane((x, W, H, t = 0) => { x.fillStyle = '#140d12'; x.fillRect(0, 0, W, H); x.fillStyle = '#ff6a4d'; for (let i = 0; i < 24; i++) x.fillRect(16 + i * 20, H - 20 - 90 * Math.abs(Math.sin(i * .9 + t * 1.4)), 13, 90 * Math.abs(Math.sin(i * .9 + t * 1.4))); for (let i = 0; i < 6; i++) { x.fillStyle = ['#ffb29c', '#cbbac6', '#6fb7ff'][i % 3]; x.fillRect(18, 20 + i * 20, 80 + (i * 83 + (t * 3 | 0) * 37) % 300, 8) } }, .94, .54, 512, 294, .95)
  mon.material.transparent = false; for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) { const m = k || sx > 0 ? new THREE.Mesh(mon.geometry, mon.material) : mon; add(m, -15.6 + sx * 1.83, 1.08 + k * .64, 28.092) }
  for (const x of [-16.7, -15.7, -14.7]) { const m = new THREE.Mesh(mon.geometry, mon.material); m.scale.set(.8, .77, 1); add(m, x, 1.12, 22.224, Math.PI) }
  // ologramma nello studio
  const holo = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(.3, 1)), new THREE.LineBasicMaterial({ color: new THREE.Color(.6, 3, 4), transparent: true, opacity: .8 })); holo.position.set(-24.9, 1.42, -23.1); scene.add(holo)
  // desktop delle scrivanie
  for (const z of [3.2, 5.6, 10.2, 12.6, 24.4, 26.8]) for (const b of [-.36, .36]) { const m = textPlane((x, W, H) => { x.fillStyle = '#10131c'; x.fillRect(0, 0, W, H); for (let i = 0; i < 17; i++) { x.fillStyle = ['#6fb7ff', '#ff9d6b', '#9fe0a8', '#c9b8ff', '#69708a'][(i * 7 + z * 10 | 0) % 5]; x.fillRect(24 + (i * 13 % 4) * 18, 22 + i * 15, 60 + (i * 47 + z * 31) % 210, 6) } }, .61, .35, 512, 300, 1.1); add(m, 3.7 + .139, 1.13, z + b, -R) }
  // pod Kubernetes: esagoni che si accendono quando passa un deploy
  const hex = new THREE.CylinderGeometry(.09, .09, .03, 6), pods = []; for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(hex, new THREE.MeshStandardMaterial({ color: '#0d2238', emissive: '#4aa8ff', roughness: .3 })); m.rotation.set(R, 0, 0); m.rotation.z = R; m.position.set(-3.2, 1.05 + (i % 4) * .27 + (Math.floor(i / 4) % 2) * .13, -32.7 - Math.floor(i / 4) * .34); scene.add(m); pods.push(m) }
  // vetro davanti ai rack
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 2.75), new THREE.MeshPhysicalMaterial({ color: '#9fc4d6', transparent: true, opacity: .1, roughness: .04, metalness: 0, envMapIntensity: 1.6, depthWrite: false })); glass.position.set(-3.28, 1.4, -33.55); glass.rotation.y = R; scene.add(glass)
  let tk = 0
  return (t, P) => { const z = P.z
    tee.rotation.y = R * .75 + Math.sin(t * .5) * .35; tee.position.y = -.02 + Math.sin(t * 1.2) * .02; const p = Math.pow(Math.max(0, Math.sin(t * 7.2)), 8); patch.material.color.setRGB(1 + p * 3, 4 + p * 8, 5 + p * 9)
    rings.forEach((m, i) => { const u = (t * .28 + i / 3) % 1; m.position.y = .35 + u * 1.4; m.material.opacity = Math.sin(u * Math.PI) * .8 })
    pods.forEach((m, i) => { m.material.emissiveIntensity = .5 + 4 * Math.pow(Math.max(0, Math.sin(t * 1.6 - i * .5)), 10) })
    if (t - tk > .06) { tk = t; mon.userData.tick(t); for (const v of Object.values(tvs)) if (Math.hypot(v.C.x - P.x, v.C.z + z) < 7) v.mesh.userData.tick(t, P) }
    holo.rotation.y = t * .5; holo.rotation.x = t * .2
  }
}

// gradazione colore: ombre verso il blu, luci calde
class Grade extends Effect { constructor () { super('Grade', `void mainImage(const in vec4 c,const in vec2 uv,out vec4 o){ vec3 x=c.rgb; float l=dot(x,vec3(.2126,.7152,.0722)); x*=vec3(.975,1.01,1.05); l=dot(x,vec3(.2126,.7152,.0722)); x=mix(vec3(l),x,1.12); x=pow(max(x,0.),vec3(1.)); x=mix(x,x*x*(3.-2.*x),.55); x+=vec3(-.004,.002,.012)*(1.-smoothstep(.0,.4,l)); x*=1.07; x*=mix(vec3(1.),vec3(1.035,1.0,.955),smoothstep(.35,1.,l)); o=vec4(clamp(x,0.,1.),c.a);} `) } }

start().catch(fail)

// senza WebGL restano i contenuti, in versione testo
function fail (err) { console.error(err); document.documentElement.classList.remove('fermo'); $('#pct').textContent = 'Non riesco ad aprire la scena 3D su questo dispositivo.'; document.body.classList.add('flat'); setTimeout(() => $('#load').classList.add('off'), 1800) }
