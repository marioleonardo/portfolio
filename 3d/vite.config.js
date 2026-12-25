import { defineConfig } from 'vite'
import fs from 'node:fs'
import { gzipSync } from 'node:zlib'
// i server non comprimono glb e bin: lo facciamo noi
const pak = { name: 'pak', apply: 'build', closeBundle () { for (const f of ['avatar.glb', 'office.bin', 'hair.bin', 'probe.hdr']) { fs.writeFileSync(`dist/${f}.pak`, gzipSync(fs.readFileSync(`dist/${f}`), { level: 9 })); fs.rmSync(`dist/${f}`) } } }
export default defineConfig({ base: './', plugins: [pak], build: { target: 'es2022', chunkSizeWarningLimit: 2000 } })
