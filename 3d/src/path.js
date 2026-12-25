// Il giro è un albero: il corridoio (z) e, per ogni riga, un ramo di lato (u, in metri).
import { ROWS } from './content.js'
export const lane = z => .25 + .55 * Math.sin(z * .19 + .4) // non cammina su un righello

export function buildPath (portrait, stand) {
  const B = ROWS.map(r => {
    const pts = [[lane(r.z), r.z]], at = [0]; let u = 0
    const go = (x, z) => { const p = pts.at(-1); u += Math.hypot(x - p[0], z - p[1]); pts.push([x, z]) }
    r.subs.forEach((s, i) => {
      if (!i) return
      const [x, z] = stand(s, portrait)
      if (r.door) { if (i === 1) { go(-3.2, 25); go(-5.1, 24.9); go(x + 1.6, 25.2) } else { const X = [0, 0, -12.2, -19.2][i]; go(X + 1, 25.1); go(X - .4, 24.9); go(x + 1.6, 25.3) } }
      go(x, z); at.push(u)
    })
    return { pts, at, len: u }
  })
  const point = s => {
    if (s.u <= 0) return [lane(s.z), s.z]
    const { pts } = B[s.r]; let u = s.u
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (u <= l || i === pts.length - 1) { const k = Math.min(1, u / l); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k] } u -= l }
  }
  // tratti ancora da fare fra due punti dell'albero
  const left = (a, t) => a.u > 0 && a.r === t.r && t.u > 0 ? Math.abs(a.u - t.u) : a.u + Math.abs(a.z - t.z) + t.u
  const step = (a, t, d) => {
    for (let k = 0; k < 4 && d > 1e-6; k++) {
      if (a.u > 0 && !(a.r === t.r && t.u > 0)) { const m = Math.min(d, a.u); a.u -= m; d -= m; if (a.u < 1e-6) a.u = 0; continue }
      if (a.u === 0 && Math.abs(a.z - t.z) > 1e-6) { const m = Math.min(d, Math.abs(t.z - a.z)); a.z += Math.sign(t.z - a.z) * m; d -= m; continue }
      a.r = t.r; const m = Math.min(d, Math.abs(t.u - a.u)); a.u += Math.sign(t.u - a.u) * m; break
    }
  }
  return { B, point, left, step }
}
