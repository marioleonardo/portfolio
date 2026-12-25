import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js'
import { EffectComposer, RenderPass, EffectPass, BloomEffect, VignetteEffect, NoiseEffect, ToneMappingEffect, ToneMappingMode, SMAAEffect, DepthOfFieldEffect, BlendFunction } from 'postprocessing'
import { N8AOPostPass } from 'n8ao'
import { posters } from './posters.js'
import { STOPS } from './content.js'
import { buildOffice, floorMirror, skyline, textPlane } from './office.js'
import { buildAvatar } from './avatar.js'

const $ = s => document.querySelector(s), qs = new URLSearchParams(location.search), small = innerWidth < 760, low = qs.has('low')
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches

// ---- testo e nuvolette
const story = $('#story'), nav = $('#nav'), wires = $('#wires'), NS = 'http://www.w3.org/2000/svg'
const secs = STOPS.map((s, i) => {
  const el = document.createElement('section'); el.id = s.id; el.style.setProperty('--c', s.color)
  el.innerHTML = `<div><em>${s.tag}</em><h2>${s.title}</h2><p>${s.text}</p></div>`; story.append(el)
  const a = Object.assign(document.createElement('a'), { textContent: s.nav, href: '#' + s.id, ariaLabel: s.nav }); a.onclick = ev => { ev.preventDefault(); scrollTo({ top: stopScroll(i), behavior: 'smooth' }) }; nav.append(a)
  s.els = s.bubbles.map(b => {
    const d = document.createElement(b.href ? 'a' : 'div'); d.className = 'b'; d.style.setProperty('--c', s.color); if (b.href) { d.href = b.href; d.target = '_blank'; d.rel = 'noopener' }
    d.innerHTML = `<b>${b.t}</b>` + (b.d ? `<span>${b.d}</span>` : '') + (b.chips ? `<span class="chips">${b.chips.map(c => `<u>${c}</u>`).join('')}</span>` : '') + (b.flow ? `<span class="flow">${b.flow.map(c => `<u>${c}</u>`).join('<i></i>')}</span>` : '') + (b.ecg ? '<svg class="ecg" viewBox="0 0 220 34" preserveAspectRatio="none"><path d="M0 20h38l5-5 5 5h9l4-17 6 28 5-11h40l5-5 5 5h9l4-17 6 28 5-11h34l5-5 5 5h9l4-17 6 28 5-11h10"/></svg>' : '')
    $('#bubbles').append(d)
    const w = ['', 'p'].map(c => { const p = document.createElementNS(NS, 'path'); p.setAttribute('class', c); p.style.setProperty('--w', s.color); wires.append(p); return p }), c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 4); c.style.setProperty('--w', s.color); wires.append(c)
    return { d, w, c, b, k: 0 }
  })
  const h = ['', 'p'].map(c => { const p = document.createElementNS(NS, 'path'); p.setAttribute('class', c); p.style.setProperty('--w', s.color); wires.append(p); return p }); s.hub = h
  return el
})
const stopScroll = i => secs[i].offsetTop + (i ? innerHeight * .45 : 0)

// ---- renderer
let renderer
try { renderer = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: qs.has('shot') }) } catch (err) { fail(err); throw err }
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.setPixelRatio(low ? 1 : Math.min(devicePixelRatio, small ? 1.6 : 1.75))
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(34, 1, .05, 200); scene.fog = new THREE.FogExp2('#c98a78', .0045)

const mgr = new THREE.LoadingManager(); mgr.onProgress = (u, a, b) => { $('#bar').style.width = a / b * 100 + '%' }
const B = f => window.__A?.[f] || import.meta.env.BASE_URL + f, tl = new THREE.TextureLoader(mgr), fl = new THREE.FileLoader(mgr)
const tex = (f, srgb) => tl.loadAsync(B(f)).then(t => { t.flipY = false; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t })
const bin = f => { fl.setResponseType('arraybuffer'); return fl.loadAsync(B(f)) }
const json = f => fetch(B(f)).then(r => r.json())

async function start () {
  const [gltf, hairB, hairJ, offB, offJ, lm, hdr, head, body, nrm, bodyN, col, bn, eye, lash] = await Promise.all([
    new GLTFLoader(mgr).loadAsync(B('avatar.glb')), bin('hair.bin'), json('hair.json'), bin('office.bin'), json('office.json'), tex('lightmap.webp'), new HDRLoader(mgr).loadAsync(B('probe.hdr')),
    tex('skin_head.webp', 1), tex('skin_body.webp', 1), tex('skin_nrm.webp'), tex('skin_body_nrm.webp'), tex('rb_col.webp', 1), tex('rb_nrm.webp'), tex('eye.webp', 1), tex('lash.webp', 1)])
  hdr.mapping = THREE.EquirectangularReflectionMapping; const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromEquirectangular(hdr).texture; scene.environmentRotation.y = Math.PI / 2 * (+qs.get('er') || 0)
  const off = buildOffice(offB, offJ, lm, offJ.lm || 6); scene.add(off.group, skyline()); posters(scene)
  const A = buildAvatar(gltf, hairB, hairJ, { head, body, nrm, bodyN, col, bn, eye, lash }, small); scene.add(A.root)

  // sole basso dalle vetrate + riempimenti da set
  const sd = new THREE.Vector3(...offJ.sun), sun = new THREE.DirectionalLight(new THREE.Color(1, .62, .34), 7.2); sun.castShadow = true; sun.shadow.mapSize.setScalar(low ? 2048 : 4096); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 7, bottom: -7, near: 1, far: 40 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .018; sun.shadow.radius = 3; scene.add(sun, sun.target)
  const key = new THREE.SpotLight('#fff0e2', 9, 9, .24, 1, 2), rim = new THREE.SpotLight('#ff4f9a', 5, 8, .8, 1, 2), fill = new THREE.PointLight('#ffd6bd', 2.6, 6, 2); scene.add(key, key.target, rim, rim.target, fill)

  const mir = floorMirror(off.parts.floor, renderer, scene, A.fine), live = props(scene, A)
  const comp = new EffectComposer(renderer, { frameBufferType: THREE.HalfFloatType, multisampling: low ? 0 : 4 })
  comp.addPass(new RenderPass(scene, camera))
  if (!low) { const ao = new N8AOPostPass(scene, camera, innerWidth, innerHeight); Object.assign(ao.configuration, { aoRadius: .55, distanceFalloff: .6, intensity: 2.6, halfRes: true, gammaCorrection: false, aoSamples: small ? 8 : 16, denoiseSamples: 6, denoiseRadius: 10 }); ao.configuration.color.set('#1a0d12'); comp.addPass(ao); comp.ao = ao }
  const dof = new DepthOfFieldEffect(camera, { focusDistance: 2.4, focusRange: 2.6, bokehScale: small ? 1.5 : 3, resolutionScale: .6 }); dof.cocMaterial.worldFocusDistance = 2.4
  const blur = low ? null : new EffectPass(camera, dof); if (blur) comp.addPass(blur)
  comp.addPass(new EffectPass(camera, new BloomEffect({ mipmapBlur: true, luminanceThreshold: 1.0, luminanceSmoothing: .35, intensity: .85, radius: .72 }), new ToneMappingEffect({ mode: ToneMappingMode.AGX }), new Grade(), new VignetteEffect({ darkness: .52, offset: .28 })))
  comp.addPass(new EffectPass(camera, new SMAAEffect(), new NoiseEffect({ premultiply: true, blendFunction: BlendFunction.SOFT_LIGHT })))
  comp.passes.at(-1).effects?.[1] && (comp.passes.at(-1).effects[1].blendMode.opacity.value = .13)

  const size = () => { const w = innerWidth, h = innerHeight; camera.aspect = w / h; camera.updateProjectionMatrix(); comp.setSize(w, h); const r = renderer.getPixelRatio(); mir.size(w * r, h * r); wires.setAttribute('viewBox', `0 0 ${w} ${h}`) }
  addEventListener('resize', size); size()

  // ---- percorso: lo scroll decide dove andare, l'avatar ci cammina
  const target = () => {
    const y = scrollY; let i = 0; while (i < STOPS.length - 1 && y >= stopScroll(i + 1) - innerHeight * .15) i++
    const a = stopScroll(i) + innerHeight * .55, b = i < STOPS.length - 1 ? stopScroll(i + 1) - innerHeight * .15 : a + 1; const t = THREE.MathUtils.clamp((y - a) / (b - a), 0, 1); const n = STOPS[Math.min(i + 1, STOPS.length - 1)]
    return { z: STOPS[i].z + (n.z - STOPS[i].z) * t, i, t }
  }
  const lane = z => .25 + .55 * Math.sin(z * .19 + .4) // non cammina su un righello
  let z = target().z, dist = z, vel = 0, turn = 0, yaw = Math.PI - .9, last = performance.now(), T = 0
  camera.position.set(1, 1.6, -z - 1.5); const cp = new THREE.Vector3(), cl = new THREE.Vector3(), p = new THREE.Vector3(), r = new THREE.Vector3(), hand = new THREE.Vector3(), wp = new THREE.Vector3(); let fov = 34, first = true
  const scr = (v, o) => { o.copy(v).project(camera); o.x = (o.x * .5 + .5) * innerWidth; o.y = (-o.y * .5 + .5) * innerHeight; return o }

  let cut = 0, cutDone = true; const veil = document.body.appendChild(Object.assign(document.createElement('div'), { ariaHidden: true })); veil.style.cssText = 'position:fixed;inset:0;background:#07040a;opacity:0;pointer-events:none;z-index:2'
  function frame (dt) {
    T += dt; const tg = target()
    // salto lungo: stacco al nero e si riparte a due passi dalla tappa
    if (cut <= 0 && Math.abs(tg.z - z) > 9.5) { cut = .7; cutDone = false }
    if (cut > 0) { cut -= dt; if (cut < .35 && !cutDone) { cutDone = true; const sg = Math.sign(tg.z - z); z = tg.z - sg * 2.2; vel = sg * 1.4; yaw = sg > 0 ? Math.PI : 0; turn = 0; first = true } veil.style.opacity = Math.max(0, 1 - Math.abs(cut - .35) / .3) }
    const gap = tg.z - z, cap = 1.6 + .6 * THREE.MathUtils.smoothstep(Math.abs(gap), 2.5, 6), want = THREE.MathUtils.clamp(gap * 2.2, -cap, cap)
    vel += (want - vel) * (1 - Math.exp(-dt * 6)); if (Math.abs(gap) < .004 && Math.abs(vel) < .02) vel = 0; z += vel * dt; const back = vel < -.25; dist += Math.abs(vel) * dt
    // fermata piu' vicina e quanto siamo "in scena"
    let n = 0; STOPS.forEach((s, i) => { if (Math.abs(s.z - z) < Math.abs(STOPS[n].z - z)) n = i }); const st = STOPS[n], near = 1 - THREE.MathUtils.smoothstep(Math.abs(st.z - z), .35, 2.4), here = near * (Math.abs(vel) < .7 ? 1 : 0)
    const x = lane(z); A.root.position.set(x, 0, -z)
    // corpo: avanti mentre cammina, verso la camera quando si ferma
    const toCam = Math.atan2(camera.position.x - x, camera.position.z + z), dir = back ? 0 : Math.PI - Math.atan(.55 * .19 * Math.cos(z * .19 + .4)), w = THREE.MathUtils.smoothstep(Math.abs(vel), .1, .6); let goal = w > .5 ? dir : toCam + st.side * -.22
    let dy = (goal - yaw) % (Math.PI * 2); if (dy > Math.PI) dy -= Math.PI * 2; if (dy < -Math.PI) dy += Math.PI * 2; const tr = THREE.MathUtils.clamp(dy * 3.6, -3.1, 3.1); turn += (tr - turn) * (1 - Math.exp(-dt * 7)); yaw += turn * dt; const step = Math.min(.62, Math.abs(turn) * .26) * (Math.abs(dy) > .12 ? 1 : 0); dist += Math.max(0, step - Math.abs(vel)) * dt; A.root.rotation.y = yaw
    // camera: inquadratura fissa alle fermate, carrellata laterale in cammino
    const s = st.cam, k = near * near * (3 - 2 * near), wide = camera.aspect < .8, mvx = THREE.MathUtils.lerp(1.55 + .5 * Math.sin(z * .33), -1.7, THREE.MathUtils.smoothstep(z, 21.4, 23.4) * (1 - THREE.MathUtils.smoothstep(z, 25, 27.4))), mvz = back ? 3.4 : 3.5 + .5 * Math.sin(z * .27)
    p.set(THREE.MathUtils.lerp(mvx, s.o[0], k), THREE.MathUtils.lerp(1.42, s.o[1], k), THREE.MathUtils.lerp(mvz, s.o[2] * (wide ? 1.45 : 1), k)); r.set(THREE.MathUtils.lerp(-.25, wide ? s.l[0] * .25 : s.l[0], k), THREE.MathUtils.lerp(1.18, wide ? 1.25 : s.l[1], k), 0)
    p.set(x + p.x, p.y, -z - p.z); r.set(x + r.x, r.y, -z); const kk = first ? 1 : 1 - Math.exp(-dt * 3.2); cp.lerp(p, kk); cl.lerp(r, kk); fov += (THREE.MathUtils.lerp(38, s.f, k) * (wide ? 1.12 : 1) - fov) * kk; first = false
    const intro = calm || scrollY > 40 ? 1 : THREE.MathUtils.smootherstep(T, 1.4, 5), ik = 1 - intro // si parte in primo piano
    const ep = ik > 0 ? p.set(x + .62, 1.72, -z - .84).lerp(cp, intro) : cp, el = ik > 0 ? r.set(x - .13, 1.69, -z).lerp(cl, intro) : cl, ef = THREE.MathUtils.lerp(27, fov, intro)
    const hh = calm ? 0 : .006 + Math.min(1, Math.abs(vel)) * .009; camera.position.set(ep.x + Math.sin(T * 1.1) * hh, ep.y + Math.sin(T * 1.7 + 1) * hh, ep.z); camera.position.x = THREE.MathUtils.clamp(camera.position.x, -4.4, 4.5); camera.position.z = Math.max(camera.position.z, -39.8); camera.lookAt(el); camera.fov = ef; camera.updateProjectionMatrix(); camera.updateMatrixWorld()
    A.pixel(2 * Math.tan(ef * Math.PI / 360) / renderer.domElement.height)
    A.update(dt, dist, Math.abs(vel) > step ? vel : step, here, camera.position, st.pose)
    sun.target.position.set(0, .8, -z - 2.); sun.position.copy(sun.target.position).addScaledVector(sd, -20)
    key.position.set(camera.position.x - x, 0, camera.position.z + z).setLength(1.9).add(hand.set(x - .7, 2.45, -z)); key.target.position.set(x, 1.74, -z); rim.position.set(x - 1.6, 2.5, -z + 1.9); rim.target.position.set(x, 1.4, -z); rim.color.set(st.color); fill.position.set(x + (camera.position.x - x) * .8, 1.45, -z + (camera.position.z + z) * .8); const fd = Math.hypot(camera.position.x - x, camera.position.z + z) * .8; fill.intensity = 2.2 * Math.min(1, fd * fd / 2.9)
    dof.cocMaterial && (dof.cocMaterial.worldFocusDistance = camera.position.distanceTo(hand.set(x, 1.6, -z)))
    live(T, z)
    ui(st, ik > .25 ? 0 : here, n, dt)
  }

  function ui (st, here, n, dt) {
    const hb = A.bone['hand_' + (st.side < 0 ? 'r' : 'l')]; hb.getWorldPosition(wp); const H = scr(wp, new THREE.Vector3()), W = innerWidth, HH = innerHeight, wide = W < 760
    STOPS.forEach((s, i) => {
      const on = i === n && here > .55; let hubK = 0, bx = 0, by = 0
      s.els.forEach((o, j) => {
        o.k += ((on ? 1 : 0) - o.k) * (1 - Math.exp(-dt * (on ? 5 - j * 1.1 : 9))); const k = o.k, vis = k > .01; o.d.style.visibility = vis ? '' : 'hidden'; o.d.classList.toggle('live', on)
        const op = v => { o.w[0].style.opacity = v * .8; o.w[1].style.opacity = v; o.c.style.opacity = v }; if (!vis) return op(0)
        const bw = o.d.offsetWidth, bh = o.d.offsetHeight, right = (st.side > 0) === (st.id !== 'x'); let cx, cy
        if (wide) { cx = j % 2 ? W - bw / 2 - 14 : bw / 2 + 14; cy = HH * .47 + Math.floor(j / 2) * 112 + (j % 2) * 26 + bh / 2 } else { const col = W * .5 + Math.min(W * .30, 430); cx = col + [0, 46, -14][j]; cy = HH * [.24, .47, .70][j] + (s.els.length === 2 ? HH * .07 : 0) }
        const fl = calm ? 0 : 1; cx += Math.sin(T * .8 + j * 2) * 5 * fl; cy += Math.sin(T * 1.05 + j * 1.7) * 7 * fl
        o.d.style.opacity = k; o.d.style.transform = `translate(${cx - bw / 2}px,${cy - bh / 2}px) scale(${.7 + .3 * k})`
        const ex = cx + (H.x < cx ? -bw / 2 : bw / 2), ey = cy, m = (ex - H.x) * .5, d = `M${H.x} ${H.y}C${H.x + m} ${H.y} ${ex - m} ${ey + Math.sin(T + j) * 14} ${ex} ${ey}`
        o.w[0].setAttribute('d', d); o.w[1].setAttribute('d', d); const L = Math.hypot(ex - H.x, ey - H.y) * 1.12; o.w[0].style.strokeDasharray = `${L * k} ${L * 2}`; o.w[1].style.strokeDashoffset = -(T * 130 + j * 60) % 184; o.c.setAttribute('cx', ex); o.c.setAttribute('cy', ey); op(k); hubK = Math.max(hubK, k)
      })
      const P = scr(wp.set(s.prop[0], s.prop[1], -s.prop[2]), new THREE.Vector3()), ok = hubK > .02 && P.z < 1 && P.x > H.x - 30
      s.hub.forEach((h, q) => { h.style.opacity = ok ? hubK * (q ? 1 : .55) : 0; if (ok) { const d = `M${P.x} ${P.y}Q${(P.x + H.x) / 2} ${Math.max(P.y, H.y) + 70} ${H.x} ${H.y}`; h.setAttribute('d', d); if (q) h.style.strokeDashoffset = -(T * 150) % 184 } })
      secs[i].classList.toggle('on', i === n && here > .4); nav.children[i].classList.toggle('on', i === n)
    })
    $('#hint').style.opacity = scrollY < 60 ? 1 : 0
  }

  // qualita' adattiva: se il dispositivo fatica scende la risoluzione, poi lo sfocato
  let acc = 0, cnt = 0
  const tune = dt => { acc += dt; if (++cnt < 50) return; const ms = acc / cnt * 1000; acc = cnt = 0; const r = renderer.getPixelRatio(); if (ms > 24 && r > .7) { renderer.setPixelRatio(Math.max(.7, r * .82)); size() } else if (ms > 24 && blur?.enabled) blur.enabled = false; else if (ms > 24 && comp.ao) comp.ao.enabled = false }
  const draw = dt => { frame(dt); A.lod(5); mir.render(camera); A.lod(camera.position.distanceTo(A.root.position) - .4); comp.render(dt) }
  if (qs.has('shot')) { document.head.append(Object.assign(document.createElement('style'), { textContent: '*{transition:none!important}' })) // per i test: salta a un punto e simula il tempo
    window.__shot = (sec, simFrames, render = true) => { for (let i = 0; i < simFrames; i++) frame(1 / 30); if (render) { mir.render(camera); comp.render(1 / 30) } return { z, vel } }
    window.__step = dt => draw(dt); window.__cam = (o, l, f) => { const a = A.root, m = a.localToWorld(new THREE.Vector3(...o)), t = a.localToWorld(new THREE.Vector3(...l)); camera.position.copy(m); camera.fov = f; camera.updateProjectionMatrix(); camera.lookAt(t); camera.updateMatrixWorld(); dof.cocMaterial.worldFocusDistance = m.distanceTo(t); mir.render(camera); comp.render(.03); comp.render(.03) }; window.__dbg = { scene, camera, A, renderer, sun, key, rim, THREE, comp }; window.__ready = true
  } else renderer.setAnimationLoop(t => { const dt = Math.min(.05, (t - last) / 1000); last = t; if (dt > 0) { draw(dt); tune(dt) } })
  $('#load').classList.add('off')
}

// oggetti animati legati ai capitoli
function props (scene, A) {
  const G = [], add = (m, x, y, z, ry = 0) => { m.position.set(x, y, -z); m.rotation.y = ry; scene.add(m); G.push(m); return m }, R = Math.PI / 2
  add(textPlane((x, W, H) => { x.clearRect(0, 0, W, H); x.textAlign = 'center'; x.lineJoin = 'round'; x.font = '700 150px "Avenir Next","Segoe UI",system-ui,sans-serif'; for (const [b, c, l] of [[46, '#ff2f88', 10], [18, '#ff5fa2', 7], [0, '#ffe3ee', 4]]) { x.shadowBlur = b; x.shadowColor = '#ff2f88'; x.strokeStyle = c; x.lineWidth = l; x.strokeText('Mario Attrovio', W / 2, 190) } }, 4.6, 1.15, 1200, 300, 2.6), -4.93, 2.3, 3.0, R)
  add(textPlane((x, W, H) => { x.clearRect(0, 0, W, H); x.textAlign = 'center'; x.font = '700 330px system-ui,sans-serif'; x.shadowBlur = 40; x.shadowColor = '#ff8a2a'; x.lineWidth = 9; x.strokeStyle = '#ffe2c4'; x.strokeText('₿', W / 2, 370) }, 1.1, 1.1, 512, 512, 2.4), -4.9, 2.25, 8.9, R)
  // maglia smart: stessa camicia dell'avatar, vuota, con patch luminosa
  const src = A.mesh.shirt.geometry, tee = new THREE.Mesh(src, new THREE.MeshPhysicalMaterial({ color: '#0f1a24', roughness: .7, emissive: '#0a4a5c', emissiveIntensity: .9, side: THREE.DoubleSide, sheen: 1, sheenColor: new THREE.Color('#35e0ff'), sheenRoughness: .35 })); tee.castShadow = true; tee.position.set(-3.7, .12, -16.3); tee.scale.setScalar(1.15); scene.add(tee)
  const patch = new THREE.Mesh(new THREE.CapsuleGeometry(.018, .06, 4, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 5, 7) })); patch.rotation.z = R; patch.position.set(0, 1.36, .165); tee.add(patch)
  const rings = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.TorusGeometry(.5, .004, 6, 80), new THREE.MeshBasicMaterial({ color: new THREE.Color(.5, 3, 4), transparent: true })); m.rotation.x = R; m.position.set(-3.7, .3, -16.3); scene.add(m); return m })
  const dash = add(textPlane((x, W, H, t) => {
    x.fillStyle = '#07131d'; x.fillRect(0, 0, W, H); x.fillStyle = '#e8fbff'; x.font = '600 44px system-ui'; x.fillText('Sessione live', 40, 78); x.fillStyle = '#35e0ff'; x.font = '26px system-ui'; x.fillText('demo · dati simulati', 40, 118)
    const L = [['Battito', 142 + Math.sin(t) * 4 | 0, 'bpm'], ['Temperatura', (37.4 + Math.sin(t * .4) * .1).toFixed(1), '°C']]; L.forEach(([a, b, c], i) => { x.fillStyle = '#0f2532'; x.fillRect(40 + i * 300, 160, 275, 150); x.fillStyle = '#9fc8d6'; x.font = '26px system-ui'; x.fillText(a, 62, 200 + 0 * i); if (i) { x.fillText(a, 362, 200) } x.fillStyle = '#fff'; x.font = '700 64px system-ui'; x.fillText(b, 62 + i * 300, 278); x.font = '26px system-ui'; x.fillText(c, 200 + i * 300, 278) })
    x.strokeStyle = '#35e0ff'; x.lineWidth = 5; x.beginPath(); for (let i = 0; i < W - 80; i += 3) { const u = (i / 150 + t * 1.3) % 1, y = u > .4 && u < .44 ? -110 : u >= .44 && u < .49 ? 60 : Math.sin(u * 6.28) * 9; x[i ? 'lineTo' : 'moveTo'](40 + i, 480 + y) } x.stroke()
    for (let i = 0; i < 11; i++) { const h = 60 + 90 * Math.abs(Math.sin(i * 1.7 + t * .3)); x.fillStyle = i % 3 ? '#1f7f98' : '#35e0ff'; x.fillRect(44 + i * 53, 850 - h, 36, h) }
  }, 1.4, 2.0, 660, 900, 1.15), -4.70, 1.6, 19.3, R); dash.material.transparent = false; dash.material.depthWrite = true
  // parete Rust: lo stesso stream su tutti i monitor, con annotazioni sopra
  const code = ['fn main() {', '  let frame = capture();', '  let h264 = encoder.encode(&frame);', '  let pkt = Packet::new(h264);', '  stream.write_all(&pkt)?;', '}']
  const wall = textPlane((x, W, H, t) => {
    x.fillStyle = '#120c10'; x.fillRect(0, 0, W, H); const f = t * 2 | 0; x.font = '34px ui-monospace,Menlo,Consolas,monospace'
    code.forEach((l, i) => { x.fillStyle = i === f % 6 ? '#ffb29c' : '#c9b8c4'; x.fillText(l, 60, 120 + i * 62) })
    for (let i = 0; i < 26; i++) { const u = (i / 26 + t * .12) % 1; x.fillStyle = `rgba(255,106,77,${Math.sin(u * 3.14)})`; x.fillRect(60 + u * (W - 120), 600 + Math.sin(i * 2.4) * 40, 26, 10) }
    x.strokeStyle = '#ffd23c'; x.lineWidth = 7; const a = Math.min(1, (t * .35 % 1.6)); x.beginPath(); x.ellipse(440, 232, 330, 46, -.03, 0, 6.3 * a); x.stroke(); x.fillStyle = '#ffd23c'; x.font = 'italic 40px system-ui'; if (a >= 1) x.fillText('60 fps?', 800, 220)
  }, 4.42, 1.96, 1400, 720, 1.25)
  add(wall, -4.835, 1.66, 24.63, R); wall.material.transparent = false; wall.material.depthWrite = true
  const pw = new THREE.MeshStandardMaterial({ color: '#0b0c10', roughness: .4 }); for (let i = 1; i < 4; i++) add(new THREE.Mesh(new THREE.BoxGeometry(.012, 2, .035), pw), -4.825, 1.66, 22.39 + i * 1.12 + .0); for (let i = 1; i < 3; i++) add(new THREE.Mesh(new THREE.BoxGeometry(.012, .035, 4.46), pw), -4.825, .64 + i * .68, 24.63)
  // desktop delle scrivanie
  for (const z of [3.2, 5.6, 10.2, 12.6, 24.4, 26.8]) for (const b of [-.36, .36]) { const m = textPlane((x, W, H) => { x.fillStyle = '#10131c'; x.fillRect(0, 0, W, H); for (let i = 0; i < 17; i++) { x.fillStyle = ['#6fb7ff', '#ff9d6b', '#9fe0a8', '#c9b8ff', '#69708a'][(i * 7 + z * 10 | 0) % 5]; x.fillRect(24 + (i * 13 % 4) * 18, 22 + i * 15, 60 + (i * 47 + z * 31) % 210, 6) } }, .61, .35, 512, 300, 1.1); add(m, 3.7 + .139, 1.13, z + b, -R) }
  // pod Kubernetes: esagoni che si accendono quando passa un deploy
  const hex = new THREE.CylinderGeometry(.09, .09, .03, 6), pods = []; for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(hex, new THREE.MeshStandardMaterial({ color: '#0d2238', emissive: '#4aa8ff', roughness: .3 })); m.rotation.set(R, 0, 0); m.rotation.z = R; m.position.set(-3.2, 1.05 + (i % 4) * .27 + (Math.floor(i / 4) % 2) * .13, -32.7 - Math.floor(i / 4) * .34); scene.add(m); pods.push(m) }
  // vetro davanti ai rack
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 2.75), new THREE.MeshPhysicalMaterial({ color: '#9fc4d6', transparent: true, opacity: .1, roughness: .04, metalness: 0, envMapIntensity: 1.6, depthWrite: false })); glass.position.set(-3.28, 1.4, -33.55); glass.rotation.y = R; scene.add(glass)
  let tk = 0
  return (t, z) => {
    tee.rotation.y = R * .75 + Math.sin(t * .5) * .35; tee.position.y = -.02 + Math.sin(t * 1.2) * .02; const p = Math.pow(Math.max(0, Math.sin(t * 7.2)), 8); patch.material.color.setRGB(1 + p * 3, 4 + p * 8, 5 + p * 9)
    rings.forEach((m, i) => { const u = (t * .28 + i / 3) % 1; m.position.y = .35 + u * 1.4; m.material.opacity = Math.sin(u * Math.PI) * .8 })
    pods.forEach((m, i) => { m.material.emissiveIntensity = .5 + 4 * Math.pow(Math.max(0, Math.sin(t * 1.6 - i * .5)), 10) })
    if (t - tk > .06) { tk = t; if (Math.abs(z - 17.5) < 7) dash.userData.tick(t); if (Math.abs(z - 24.5) < 7) wall.userData.tick(t) }
  }
}

// gradazione colore: ombre verso il blu, luci calde
import { Effect } from 'postprocessing'
class Grade extends Effect { constructor () { super('Grade', `void mainImage(const in vec4 c,const in vec2 uv,out vec4 o){ vec3 x=c.rgb; float l=dot(x,vec3(.2126,.7152,.0722)); x=mix(vec3(l),x,1.14); x=pow(max(x,0.),vec3(1.06)); x=mix(x,x*x*(3.-2.*x),.68); x+=vec3(-.008,.0,.016)*(1.-smoothstep(.0,.4,l)); x*=1.07; x*=mix(vec3(1.),vec3(1.035,1.0,.955),smoothstep(.35,1.,l)); o=vec4(clamp(x,0.,1.),c.a);} `) } }

start().catch(fail)

// senza WebGL restano i contenuti, in versione testo
function fail (err) { console.error(err); $('#pct').textContent = 'Non riesco ad aprire la scena 3D su questo dispositivo.'; document.body.classList.add('flat'); STOPS.forEach((s, i) => s.els.forEach(o => { o.d.style.cssText += ';transform:none;opacity:1;visibility:visible'; secs[i].firstChild.append(o.d) })); setTimeout(() => $('#load').classList.add('off'), 1800) }
