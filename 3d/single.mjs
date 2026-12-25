// dist/ -> un solo file HTML, apribile anche senza server
import fs from 'node:fs'
const d = 'dist/', a = fs.readdirSync(d + 'assets'), css = fs.readFileSync(d + 'assets/' + a.find(f => f.endsWith('.css')), 'utf8'), js = fs.readFileSync(d + 'assets/' + a.find(f => f.endsWith('.js')), 'utf8')
const A = Object.fromEntries(fs.readdirSync('dist', { recursive: true }).filter(f => fs.statSync('dist/' + f).isFile() && !/^assets|html$|txt$/.test(f)).map(f => [f, `data:${f.endsWith('.webp') ? 'image/webp' : f.endsWith('.mp3') ? 'audio/mpeg' : f.endsWith('.json') ? 'application/json' : 'application/octet-stream'};base64,` + fs.readFileSync('dist/' + f).toString('base64')]))
let h = fs.readFileSync(d + 'index.html', 'utf8').replace(/<script type="module".*?<\/script>/s, '').replace(/<link rel="stylesheet".*?>/, () => `<style>${css}</style>`)
h = h.replace(/\.\/(foto_[dm]\.webp)/g, (_, f) => { const u = A[f]; delete A[f]; return u })
h = h.replace('</body>', () => `<script>window.__A=${JSON.stringify(A)}</script><script type="module">${js.replaceAll('</script', '<\\/script')}</script></body>`)
fs.writeFileSync('portfolio-3d.html', h); console.log((h.length / 1e6).toFixed(1) + ' MB')
