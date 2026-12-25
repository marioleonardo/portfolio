import * as THREE from 'three'

// Luce indiretta gia' calcolata in Cycles; il sole invece e' in tempo reale.
const LIGHTS = /* glsl */`
#if defined( RE_IndirectDiffuse )
  vec3 lm = texture2D( lightMap, vLightMapUv ).rgb;
  irradiance = lm * lm * lightMapIntensity;
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
#endif
`

export function buildOffice (buf, info, lightMap, lmScale) {
  const g = new THREE.Group(), byName = {}
  lightMap.flipY = false
  for (const [name, m] of Object.entries(info.meshes)) {
    const f = new Float32Array(buf, m.o, m.v * 8), ib = new THREE.InterleavedBuffer(f, 8)
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.InterleavedBufferAttribute(ib, 3, 0))
    geo.setAttribute('normal', new THREE.InterleavedBufferAttribute(ib, 3, 3))
    geo.setAttribute('uv', new THREE.InterleavedBufferAttribute(ib, 2, 6))
    geo.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, m.o + m.v * 32, m.i), 1))
    const color = new THREE.Color().setRGB(...m.c)
    let mat
    if (m.e > 0) mat = new THREE.MeshBasicMaterial({ color: color.multiplyScalar(name === 'screen' ? .55 : name === 'led' ? 5 : 6) })
    else {
      mat = new THREE.MeshStandardMaterial({ color, roughness: m.r, metalness: m.m, lightMap, lightMapIntensity: Math.PI * lmScale, side: name === 'leaf' ? THREE.DoubleSide : THREE.FrontSide })
      mat.onBeforeCompile = s => {
        s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_maps>', LIGHTS)
        s.uniforms.uMat = { value: ({ floor: 1, brick: 2, wood: 3, wall: 4, green: 4, plum: 4, accent: 4, concrete: 7, fabric: 5, fabric2: 5, rug: 6 })[name] || 0 }
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vWN;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz; vWN=normal;')
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + DETAIL)
          .replace('#include <color_fragment>', 'vec3 dN=vec3(0.); float dR=0.; diffuseColor.rgb*=detail(vW,vWN,dN,dR);')
          .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(roughness+dR,.05,1.);')
          .replace('#include <normal_fragment_maps>', 'normal=normalize(normal+(viewMatrix*vec4(dN,0.)).xyz);')
        if (name === 'floor') mat.userData.shader = s
      }
      mat.customProgramCacheKey = () => name
    }
    const o = new THREE.Mesh(geo, mat); o.name = name; o.castShadow = !(m.e > 0) && name !== 'floor'; o.receiveShadow = true
    g.add(o); byName[name] = o
  }
  return { group: g, parts: byName }
}

const DETAIL = /* glsl */`
varying vec3 vW; varying vec3 vWN; uniform int uMat;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 detail(vec3 w,vec3 n,out vec3 dn,out float dr){
  dn=vec3(0.);dr=0.; vec2 p=abs(n.y)>.6?w.xz:abs(n.x)>.6?w.zy:w.xy;
  if(uMat==1){ float a=fb(p*.7),b=fb(p*5.),c=n2(p*70.); vec2 q=abs(fract(p/vec2(2.5,2.75)+.5)-.5)*vec2(2.5,2.75); float j=smoothstep(.004,.009,min(q.x,q.y));
    dr=(a-.5)*.42+(b-.5)*.16; dn=vec3(n2(p*9.)-.5,0.,n2(p*9.+31.)-.5)*.012; return vec3(mix(.72,1.14,a)*mix(.92,1.05,b)*mix(.97,1.03,c))*mix(.45,1.,j); }
  if(uMat==2){ vec2 s=vec2(.25,.078); vec2 q=p/s; float r=floor(q.y); q.x+=.5*mod(r,2.); vec2 id=floor(q),f=abs(fract(q)-.5)*s; float m=smoothstep(s.x*.5-.004,s.x*.5-.011,f.x)*smoothstep(s.y*.5-.004,s.y*.5-.011,f.y);
    float v=h1(id); float g=fb(p*30.); vec2 e=(fract(q)-.5); dn=vec3(0.,sign(e.y)*(1.-smoothstep(s.y*.5-.004,s.y*.5-.014,f.y))*.5,sign(e.x)*(1.-smoothstep(s.x*.5-.004,s.x*.5-.014,f.x))*.5)+ (g-.5)*.25*vec3(0.,1.,1.); return mix(vec3(1.5,1.7,1.8)*(.75+.3*g),mix(vec3(.62,.5,.5),vec3(1.2,1.1,1.),v)*(.7+.55*g),m); }
  if(uMat==3){ float g=fb(vec2(p.x*42.,p.y*2.2)); float g2=fb(vec2(p.x*9.,p.y*.8)+4.); dr=(g-.5)*.25; return mix(vec3(.55,.5,.45),vec3(1.25,1.18,1.08),g*.55+g2*.5); }
  if(uMat==4){ float a=fb(p*1.3),b=n2(p*160.); dn=vec3(b-.5)*.012; return vec3(.93+.12*a); }
  if(uMat==7){ float a=fb(p*1.1),b=fb(p*9.),c=n2(p*90.); vec2 q=abs(fract(p/vec2(1.75,1.85))-.5)*vec2(1.75,1.85); float j=smoothstep(.0,.006,min(.875-q.x,.925-q.y)); dn=vec3(b-.5)*.08; dr=(a-.5)*.2; return vec3(mix(.72,1.16,a)*mix(.9,1.08,b)*mix(.97,1.03,c))*mix(.5,1.,j); }
  if(uMat>=5){ vec2 t=p*(uMat==5?420.:210.); float k=.5+.5*sin(t.x)*sin(t.y); dn=vec3(sin(t.x),0.,sin(t.y))*.12; return vec3(.72+.32*k)*(.85+.3*fb(p*7.)); }
  return vec3(1.);
}
`

// Pavimento riflettente: seconda camera specchiata e sfocatura in base alla distanza.
export function floorMirror (floor, renderer, scene, hide) {
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), cam = new THREE.PerspectiveCamera(), M = new THREE.Matrix4(), u = { tMir: { value: rt.texture }, uMir: { value: M } }
  const old = floor.material.onBeforeCompile
  floor.material.onBeforeCompile = s => {
    old(s); Object.assign(s.uniforms, u)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tMir; uniform mat4 uMir;')
      .replace('#include <opaque_fragment>', /* glsl */`
      { vec4 q=uMir*vec4(vW,1.); vec2 uv=q.xy/q.w; float rr=roughnessFactor; vec3 c=vec3(0.); float sm=0.;
        for(int i=0;i<7;i++){ float o=float(i)-3.; float k=exp(-o*o*.18); c+=k*textureLod(tMir,uv+vec2(dN.x*.35,o*.0055*rr*2.+dN.z*.35),1.+rr*4.6).rgb; sm+=k; }
        float fr=.045+.75*pow(1.-saturate(dot(normalize(vViewPosition),normal)),4.2); outgoingLight+=min(c/sm,vec3(5.))*fr*mix(1.25,.35,rr); }
      #include <opaque_fragment>`)
  }
  floor.material.envMapIntensity = 0
  const p = new THREE.Vector3(), d = new THREE.Vector3()
  return {
    size: (w, h) => rt.setSize(w >> 1, h >> 1),
    render (camera) {
      camera.updateMatrixWorld(); p.setFromMatrixPosition(camera.matrixWorld); camera.getWorldDirection(d)
      cam.position.set(p.x, -p.y, p.z); cam.up.set(0, -1, 0); cam.lookAt(p.x + d.x, -p.y - d.y, p.z + d.z); cam.projectionMatrix.copy(camera.projectionMatrix); cam.projectionMatrixInverse.copy(camera.projectionMatrixInverse); cam.updateMatrixWorld()
      M.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse)
      const a = renderer.shadowMap.autoUpdate, tm = renderer.toneMapping; renderer.shadowMap.autoUpdate = false; renderer.toneMapping = THREE.NoToneMapping
      floor.visible = false; hide.forEach(o => { o.visible = false })
      renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, cam); renderer.setRenderTarget(null)
      floor.visible = true; hide.forEach(o => { o.visible = true }); renderer.shadowMap.autoUpdate = a; renderer.toneMapping = tm
    },
  }
}

// Tramonto sul lungomare, disegnato su canvas e messo fuori dalle finestre.
export function skyline () {
  const W = 4096, H = 1024, c = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = c.getContext('2d')
  let s = 11; const r = (a = 1, b = 0) => { s = (s * 16807) % 2147483647; return b + (a - b) * (s / 2147483647) }
  const hz = 640, g = x.createLinearGradient(0, 0, 0, hz)
  ;[[0, '#3b3f86'], [.3, '#8a5a9e'], [.55, '#e0708c'], [.78, '#ff9a62'], [1, '#ffd08a']].forEach(([o, k]) => g.addColorStop(o, k)); x.fillStyle = g; x.fillRect(0, 0, W, hz)
  const sx = 1480, sy = 520, sg = x.createRadialGradient(sx, sy, 0, sx, sy, 760); sg.addColorStop(0, 'rgba(255,250,220,1)'); sg.addColorStop(.06, 'rgba(255,228,160,.95)'); sg.addColorStop(.3, 'rgba(255,160,90,.42)'); sg.addColorStop(1, 'rgba(255,120,90,0)'); x.fillStyle = sg; x.fillRect(0, 0, W, hz)
  x.filter = 'blur(9px)'
  for (let i = 0; i < 150; i++) { const cy = r(470, 60), w = r(420, 90), cx = r(W); x.fillStyle = `rgba(${cy > 300 ? '255,196,150' : '240,150,180'},${r(.22, .05)})`; x.beginPath(); x.ellipse(cx, cy, w, r(13, 3), r(.05, -.05), 0, 7); x.fill() }
  x.filter = 'none'
  const sea = x.createLinearGradient(0, hz, 0, H); sea.addColorStop(0, '#ffb27a'); sea.addColorStop(.18, '#b76d86'); sea.addColorStop(1, '#2e3358'); x.fillStyle = sea; x.fillRect(0, hz, W, H)
  for (let i = 0; i < 2600; i++) { const y = hz + Math.pow(r(), 1.7) * 380, k = Math.exp(-Math.pow((r(W, 0) - sx) / 500, 2)); x.fillStyle = `rgba(255,${210 + r(40) | 0},170,${r(.32)})`; x.fillRect(sx + (r() + r() + r() - 1.5) * (120 + (y - hz) * 2.6), y, r(46, 8), 1.6 + (y - hz) / 130); if (k > .9) x.fillStyle = '#0000' }
  // tre file di palazzi, le piu' lontane si perdono nella foschia
  for (const [n, base, top, c0, c1, lit] of [[330, hz + 2, 62, '#d98a86', '#eba183', 0], [250, hz + 6, 104, '#a8687f', '#cf8583', .1], [170, hz + 14, 150, '#5d4263', '#93607a', .34]]) for (let i = 0; i < n; i++) {
    const bx = r(W), w = r(34, 10), cl = .55 + .45 * Math.sin(bx * .004 + n), near = Math.min(1, .3 + Math.abs(bx - sx) / 700), h = r(top, top * .2) * cl * near + 6, y0 = base - h, gr = x.createLinearGradient(0, y0, 0, base); gr.addColorStop(0, c0); gr.addColorStop(1, c1); x.fillStyle = gr; x.fillRect(bx, y0, w, h + 8)
    if (r() > .5) x.fillRect(bx + w * .25, y0 - r(9, 3), w * .5, 10); if (r() > .8) x.fillRect(bx + w * .5, y0 - r(26, 10), 1.2, 28)
    x.fillStyle = `rgba(255,190,130,${r(.35, .08)})`; const sideL = bx > sx; x.fillRect(sideL ? bx : bx + w - 2.5, y0, 2.5, h)
    if (lit) for (let yy = y0 + 4; yy < base - 3; yy += 4) for (let xx = bx + 3; xx < bx + w - 4; xx += 3.6) if (r() < lit) { x.fillStyle = `rgba(255,${200 + r(45) | 0},${140 + r(60) | 0},${r(.75, .2)})`; x.fillRect(xx, yy, 1.8, 2) }
  }
  const hz2 = x.createLinearGradient(0, hz - 90, 0, hz + 24); hz2.addColorStop(0, 'rgba(255,190,130,0)'); hz2.addColorStop(1, 'rgba(255,190,140,.42)'); x.fillStyle = hz2; x.fillRect(0, hz - 90, W, 114)
  x.fillStyle = '#1c1628'; x.fillRect(0, H - 64, W, 64)
  x.strokeStyle = x.fillStyle = '#2a1a2c'
  for (let i = 0; i < 30; i++) {
    const px = i * W / 30 + r(60), h = r(440, 270), le = r(40, -40), by = 1010, tx = px + le, ty = by - h
    x.lineWidth = 11; x.beginPath(); x.moveTo(px, by); x.quadraticCurveTo(px + le * .2, by - h * .6, tx, ty); x.stroke()
    for (let k = 0; k < 13; k++) { const a = -Math.PI * (k / 12) * 1.25 + .4, L = r(125, 82); for (let j = 0; j < 26; j++) { const t = j / 25, fx = tx + Math.cos(a) * L * t, fy = ty + Math.sin(a) * L * t * .75 + t * t * 72; x.lineWidth = 2.4; x.beginPath(); x.moveTo(fx, fy); x.lineTo(fx - 9 + 5 * Math.cos(a), fy + 27 * (1 - t * .65)); x.moveTo(fx, fy); x.lineTo(fx + 11 * Math.cos(a), fy + 25 * (1 - t * .65)); x.stroke() } }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  const m = new THREE.Mesh(new THREE.CylinderGeometry(70, 70, 56, 64, 1, true, .02, Math.PI - .04), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, color: new THREE.Color(1.5, 1.42, 1.4), fog: false }))
  m.position.set(-8, 5.4, -18); m.scale.x = 1; return m
}

export function textPlane (draw, w, h, W, H, gain = 1) {
  const c = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = c.getContext('2d'); draw(x, W, H, 0)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, color: new THREE.Color(gain, gain, gain) }))
  m.userData.tick = (time, st) => { draw(x, W, H, time, st); t.needsUpdate = true }; return m
}
