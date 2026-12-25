// Voce dell'avatar: parti in fila, frasi di passaggio, silenzio al tocco. Senza file in public/voce non compare nulla.
const SCENE = ['ciao', 'bitpolito', 'team', 'hcube', 'app', 'dash', 'progetti', 'cluedo', 'rust', 'sito', 'newesis', 'cluster', 'contatti']
const NUV = { ciao: 'cosafaccio politecnico', bitpolito: 'ruolo stack_bitpolito', team: 'bitgeneration alumni', hcube: 'leadfullstack patch', app: 'bluetooth firmware', dash: 'temporeale react', cluedo: 'comesigioca catena stack_cluedo', rust: 'streaming annotazioni stack_rust', sito: 'luce stack_sito', newesis: 'cosafa automazione', cluster: 'gitops kubernetes' }
// apertura, larga, tonda, chiusa per: riposo A E I O U MBP FV altre
const FORME = [[-.03, 0, 0, .55], [.56, .05, 0, 0], [.34, .36, 0, 0], [.17, .5, 0, 0], [.36, 0, .55, 0], [.10, 0, .85, 0], [-.09, 0, .05, 1.35], [.07, .1, 0, .45], [.17, .12, .06, 0]]
export async function buildVoce (B, rows) {
  let lista; try { lista = new Set(await (await fetch(B('voce/lista.json'))).json()) } catch { return null }
  if (!lista.size) return null
  const labbra = await fetch(B('voce/labbra.json')).then(r => r.json()).catch(() => ({})), bocca = [0, 0, 0, 0]
  const nome = new Map(); let c = 0; rows.forEach(r => r.subs.forEach(s => nome.set(s, SCENE[c++])))
  const parti = p => [...lista].filter(i => i.startsWith(p + '_') && /^\d+$/.test(i.slice(p.length + 1))).sort((a, b) => a.slice(p.length + 1) - b.slice(p.length + 1))
  const buf = new Map(), sentite = new Set(), usate = {}; let ctx, an, dati, out, on = false, muto = false, fila = [], ora = null, giro = 0, scena = null, fermo = 0, liv = 0, scheda = false, resto = []
  const carica = id => { if (!buf.has(id)) buf.set(id, fetch(B(`voce/${id}.mp3`)).then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b)).catch(() => null)); return buf.get(id) }
  const caso = p => { const l = parti(p); if (!l.length) return null; const u = usate[p] ||= []; if (u.length >= l.length) u.splice(0, u.length - 1); const k = l.filter(i => !u.includes(i)), i = k[Math.floor(Math.random() * k.length)]; u.push(i); return i }
  function taglia () { giro++; if (ora) { const { g, s } = ora, t = ctx.currentTime; g.gain.setTargetAtTime(0, t, .05); s.stop(t + .3); ora = null } const r = fila; fila = []; return r }
  async function avanti () {
    if (ora || !fila.length) return; const id = fila.shift(), q = ++giro, b = await carica(id); if (q !== giro) return; if (!b) return avanti()
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.connect(g).connect(an); s.start(); ora = { id, s, g, t0: ctx.currentTime + (ctx.outputLatency || 0), l: labbra[id] }; fermo = 0; if (fila[0]) carica(fila[0])
    s.onended = () => { if (ora?.s !== s) return; ora = null; sentite.add(id); setTimeout(() => q === giro && avanti(), 320) }
  }
  const di = (ids, taglio = true) => { if (!on || !ctx) return; if (taglio) taglia(); fila.push(...ids.filter(i => i && lista.has(i))); avanti() }
  const V = {
    get attiva () { return on }, get parla () { return !!ora }, get stato () { return { on, muto, ora: ora?.id, fila: [...fila], liv } },
    accendi () { on = !on; if (!on) { taglia(); return on } muto = false; if (!ctx) { ctx = new AudioContext(); an = ctx.createAnalyser(); an.fftSize = 1024; an.smoothingTimeConstant = 0; dati = new Float32Array(1024); an.connect(ctx.destination) } ctx.resume(); sentite.clear(); if (scena) di(parti(nome.get(scena))); return on },
    // si parte verso un'altra tappa: se stava parlando chiude con una frase di passaggio
    parti (modo) { if (!on || muto) return; const stava = ora || fila.length; if (stava || modo === 'lato') di([caso(modo)]) },
    arriva (s) { if (scena === s) return; scena = s; resto = []; if (!on || muto || scheda) return; const l = parti(nome.get(s)), n = l.filter(i => !sentite.has(i)); di(n.length ? n : [caso('indietro')], !ora || !/^(avanti|lato|indietro|salto)_/.test(ora.id)) },
    scheda (s, i) { if (!on) return; scheda = true; if (ora && /^(ciao|bitpolito|team|hcube|app|dash|progetti|cluedo|rust|sito|newesis|cluster|contatti)_/.test(ora.id)) resto = [...fila]; else resto = []; const n = NUV[nome.get(s)]?.split(' ')[i]; di([n && 'n_' + n]) },
    chiudi () { if (!scheda) return; scheda = false; if (muto) return taglia(); di(resto); resto = [] },
    tocca () { if (!on) return false; if (!muto) { resto = taglia(); muto = true; di([caso('silenzio')]) } else { muto = false; di([caso('riprendi'), ...(resto.length ? resto : parti(nome.get(scena)).filter(i => !sentite.has(i)))]); resto = [] } return true },
    schermo (link) { if (!on || muto || ora) return; di([lista.has('schermo_1') && ['schermo_1', 'schermo_2'][Math.random() * 2 | 0], link && !sentite.has('schermo_3') && 'schermo_3']) },
    link () { if (on && !muto) di([['link_1', 'link_2'][Math.random() * 2 | 0]]) },
    torna () { if (on && !muto) di(['link_3']) },
    // apertura della bocca dal volume reale; null = voce spenta
    passo (dt) {
      if (!on) return null; let l = 0
      if (ora) { an.getFloatTimeDomainData(dati); let e = 0; for (const x of dati) e += x * x; l = Math.min(1, Math.max(0, Math.sqrt(e / dati.length) - .015) * 3.5) ** .8 } else if (!muto && !scheda && !document.hidden) { fermo += dt; if (fermo > 28) { fermo = -30; di([caso('attesa')]) } }
      liv += (l - liv) * (1 - Math.exp(-dt * (l > liv ? 32 : 18))); 
      // la bocca anticipa il suono di qualche centesimo, come nel parlato vero
      let f = FORME[0], vol = 1; if (ora?.l) { const t = (ctx.currentTime - ora.t0 + .055) * 100, e = ora.l; let i = 0; while (i < e.length - 2 && e[i + 2] <= t) i += 2; if (t >= e[0]) f = FORME[e[i + 1]]; vol = .55 + .6 * liv } else if (ora) f = [liv * .4, 0, 0, 0]
      const k = 1 - Math.exp(-dt * 19), kc = 1 - Math.exp(-dt * 34); for (let i = 0; i < 4; i++) bocca[i] += (f[i] * (i === 3 ? 1 : i ? .6 + .4 * vol : vol) - bocca[i]) * (f[3] > .4 && i !== 1 ? kc : k)
      return { liv, bocca, parla: !!ora, muto }
    },
  }
  document.addEventListener('visibilitychange', () => { if (ctx && on) document.hidden ? ctx.suspend() : ctx.resume() })
  return V
}
