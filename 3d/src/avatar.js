import * as THREE from 'three'

const STRIDE = 1.496 // metri per ciclo di passo: tiene i piedi fermi a terra
const q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), v2 = new THREE.Vector3()
const Q = (x, y, z) => new THREE.Quaternion().setFromEuler(e.set(x, y, z, 'XYZ'))

function skin (tx, mo) {
  const m = new THREE.MeshPhysicalMaterial({ color: '#f0fbff', map: tx.head, normalMap: tx.nrm, normalScale: new THREE.Vector2(.8, .8), roughness: .46, specularIntensity: .8, sheen: .15, sheenRoughness: .5, sheenColor: new THREE.Color('#ffb59a'), envMapIntensity: 1.35 })
  m.onBeforeCompile = s => {
    s.uniforms.uMo = { value: new THREE.Vector3(...mo) }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aH; varying float vH; varying vec3 vB;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvB=position; vH=aH;')
    s.uniforms.tBody = { value: tx.body }; s.uniforms.tBodyN = { value: tx.bodyN }
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform mat3 normalMatrix; uniform sampler2D tBody,tBodyN; uniform vec3 uMo; varying vec3 vB; varying float vH;\nfloat hs(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); } float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z); }\nfloat pore(vec3 p){ return vn(p*1500.)*.6+vn(p*750.+7.)*.4; }')
      .replace('#include <map_fragment>', 'bool isH=vMapUv.x>.626; vec2 hu=vec2((vMapUv.x-.625)/.375,vMapUv.y); vec2 gx=dFdx(vMapUv),gy=dFdy(vMapUv); vec4 sk=isH?textureGrad(map,hu,gx/vec2(.375,1.),gy/vec2(.375,1.)):textureGrad(tBody,vec2(vMapUv.x/.625,vMapUv.y),gx,gy); sk.rgb=pow(sk.rgb,vec3(isH?1.2:1.12))*.94; sk.rgb=mix(vec3(dot(sk.rgb,vec3(.3,.59,.11))),sk.rgb,isH?.92:.80); vec3 md=vB-uMo; float mi=smoothstep(-.010,-.020,md.z+md.x*md.x*9.)*smoothstep(1.,.8,length(md.xy/vec2(.027,.013))); diffuseColor.rgb*=sk.rgb*mix(1.,.10,mi); float mo=vn(vB*160.)-.5, m2=vn(vB*46.+9.)-.5, m3=vn(vB*620.)-.5; float lipk=isH?smoothstep(1.12,.72,length((md.xy-vec2(0.,md.x*md.x*3.))/vec2(.027,.0125)))*smoothstep(-.03,-.012,md.z)*smoothstep(.05,.16,sk.r-sk.g*1.32):0.; float cr=vn(vec3(vB.x*1500.,vB.y*170.,vB.z*170.)); float flush=isH?exp(-dot(md-vec3(0.,.034,.018),md-vec3(0.,.034,.018))*4200.)+.55*exp(-(pow(abs(md.x)-.040,2.)+pow(md.y-.034,2.))*2600.):0.; diffuseColor.rgb*=mix(vec3(1.),vec3(1.05,.88,.87),clamp(flush,0.,1.)*.75); diffuseColor.rgb*=vec3(1.+mo*.07+m2*.05,1.-mo*.09-m2*.08,1.-mo*.09-m2*.07)*(1.+m3*.09)*vec3(.96,1.01,1.06); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.33)))*vec3(1.62,.86,.76),lipk*.5); diffuseColor.rgb*=mix(1.,.74+.36*cr,lipk); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.007,.005),vH*.93);')
      .replace('#include <normal_fragment_maps>', '{ vec3 mapN=(isH?textureGrad(normalMap,hu,gx/vec2(.375,1.),gy/vec2(.375,1.)):textureGrad(tBodyN,vec2(vMapUv.x/.625,vMapUv.y),gx,gy)).xyz*2.-1.; mapN.xy*=normalScale; normal=normalize(tbn*mapN); float pf=clamp(1.3-length(fwidth(vB))*1100.,0.,1.); if(pf>0.){ const float pe=.00025; float p0=pore(vB); vec3 pg=vec3(pore(vB+vec3(pe,0,0))-p0,pore(vB+vec3(0,pe,0))-p0,pore(vB+vec3(0,0,pe))-p0); normal=normalize(normal-pf*mix(.36,.12,lipk)*(normalMatrix*pg)); const float le=.0003; float c0=vn(vec3(vB.x*1500.,vB.yz*170.)),c1=vn(vec3((vB.x+le)*1500.,vB.yz*170.)); normal=normalize(normal-lipk*pf*.30*(c1-c0)*(normalMatrix*vec3(1.,0.,0.))); } }')
      .replace('#include <roughnessmap_fragment>', 'float lu=dot(sk.rgb,vec3(.33)); float roughnessFactor=clamp(roughness+(.36-lu)*.35+(vn(vB*900.)-.5)*.22-lipk*.05+flush*.03,.30,.9);')
      // luce che entra nella pelle: il bordo dell'ombra vira al rosso
      .replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );', 'vec3 wr=vec3(.30,.13,.08); float nl=dot(geometryNormal,directLight.direction); reflectedLight.directDiffuse += clamp((nl+wr)/((1.+wr)*(1.+wr)),0.,1.)*directLight.color*BRDF_Lambert(material.diffuseColor);'))
  }
  return m
}

const PX = { value: .0005 } // quanto e' grande un pixel a un metro
const SW = { value: new THREE.Vector3() }, EYE = { value: new THREE.Vector2() } // ondeggio dei capelli, sguardo

// Capelli e barba: nastri sottili rivolti alla camera, con riflesso lungo la fibra.
function smooth (p, n, k) { // spline: niente spigoli nei ricci
  const K = k * 2 - 1, o = new Float32Array(n * K * 3)
  for (let i = 0; i < n; i++) for (let j = 0; j < K; j++) for (let d = 0; d < 3; d++) {
    const b = i * k, a = j >> 1, g = m => p[(b + Math.max(0, Math.min(k - 1, m))) * 3 + d]
    o[(i * K + j) * 3 + d] = j & 1 ? (9 * (g(a) + g(a + 1)) - g(a - 1) - g(a + 2)) / 16 : g(a)
  }
  return o
}
function strands (pts, n, k, color, width, tip, px, mor, ms = 0) {
  const N = n * k * 2, P = new Float32Array(N * 3), T = new Float32Array(N * 3), A = new Float32Array(N * 3), I = new Uint32Array(n * (k - 1) * 6)
  for (let i = 0, o = 0, w = 0; i < n; i++) {
    const rnd = Math.random()
    for (let j = 0; j < k; j++) {
      const a = (i * k + j) * 3, b = (i * k + Math.min(j + 1, k - 1)) * 3, c = (i * k + Math.max(j - 1, 0)) * 3
      for (let s = -1; s < 2; s += 2, w++) for (let d = 0; d < 3; d++) { P[w * 3 + d] = pts[a + d]; T[w * 3 + d] = pts[b + d] - pts[c + d]; A[w * 3 + d] = d === 0 ? s : d === 1 ? j / (k - 1) : rnd }
      if (j < k - 1) { const z = (i * k + j) * 2; I.set([z, z + 1, z + 2, z + 1, z + 3, z + 2], o); o += 6 }
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(T, 3)); g.setAttribute('aS', new THREE.BufferAttribute(A, 3)); g.setIndex(new THREE.BufferAttribute(I, 1))
  if (mor) for (let t = 0; t < 6; t++) { const D = new Int8Array(N * 3); for (let i = 0; i < n; i++) for (let j = 0; j < k * 2; j++) for (let d = 0; d < 3; d++) D[(i * k * 2 + j) * 3 + d] = mor[(i * 6 + t) * 3 + d]; g.setAttribute('aM' + t, new THREE.BufferAttribute(D, 3, true)) }
  const uM = { value: new THREE.Vector3() }, uN = { value: new THREE.Vector3() }
  const m = new THREE.MeshPhysicalMaterial({ color, roughness: .55, side: THREE.DoubleSide, envMapIntensity: .95, alphaToCoverage: !mor })
  m.onBeforeCompile = s => {
    s.uniforms.uW = { value: width }; s.uniforms.uTip = { value: tip }; s.uniforms.uM = uM; s.uniforms.uN = uN; s.uniforms.uSw = SW; s.uniforms.uPx = PX; if (mor) s.defines = { ...s.defines, MOR: 1 }
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aS; uniform vec3 uM,uN,uSw; uniform float uW,uTip,uPx;\n#ifdef MOR\nattribute vec3 aM0,aM1,aM2,aM3,aM4,aM5;\n#endif\n varying vec3 vT; varying vec3 vS; varying float vE;')
      .replace('#include <beginnormal_vertex>', 'vec3 lc=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-position; vec3 tg=normalize(normal+vec3(1e-6)); vec3 objectNormal=normalize(normalize(position-vec3(0.,.075,.0))+normalize(lc)*.35);')
      .replace('#include <begin_vertex>', `vec3 sd=normalize(cross(tg,normalize(lc))); float ws=max(uW,length(lc)*max(${px},uPx*${mor ? '.22' : '.46'}))*mix(1.,uTip,aS.y*aS.y); vec3 transformed=position+sd*aS.x*ws+uSw*aS.y*aS.y*(.6+.8*aS.z)*${px === '.00016' ? '1.' : '0.'};
#ifdef MOR
 transformed+=(aM0*uM.x+aM1*uM.y+aM2*uM.z+aM3*uN.x+aM4*uN.y+aM5*uN.z)*${ms.toFixed(6)};
#endif
 vT=normalize((modelViewMatrix*vec4(tg,0.)).xyz); vS=aS; vE=aS.x;`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vT; varying vec3 vS; varying float vE;')
      .replace('#include <color_fragment>', 'diffuseColor.a=mix((1.-.4*vE*vE)*(1.-.8*smoothstep(.6,1.,vS.y)),1.,smoothstep(1.1,1.9,length(vViewPosition))); float dp=smoothstep(.0,.55,vS.y); diffuseColor.rgb*=mix(.42,1.2,dp)*mix(mix(.7,1.4,vS.z),1.,smoothstep(1.4,3.4,length(vViewPosition)));')
      .replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;')
      .replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );', `
        float fd=smoothstep(1.1,3.2,length(vViewPosition)); vec3 H=normalize(directLight.direction+geometryViewDir); vec3 tt=normalize(vT); float th=dot(normalize(tt+geometryNormal*.12),H), th2=dot(normalize(tt-geometryNormal*(.14+.2*vS.z)),H);
        float s1=pow(sqrt(max(0.,1.-th*th)),110.), s2=pow(sqrt(max(0.,1.-th2*th2)),26.); float nl=saturate(dot(geometryNormal,directLight.direction)*.62+.38); float bk=pow(saturate(dot(-directLight.direction,geometryViewDir)),5.);
        reflectedLight.directDiffuse += directLight.color*material.diffuseColor*(nl*.30+bk*.16);
        reflectedLight.directSpecular += directLight.color*nl*(vec3(.035,.031,.028)*s1*mix(1.,.12,fd)+mix(material.diffuseColor,vec3(dot(material.diffuseColor,vec3(.33))),.45)*mix(1.1,.5,fd)*s2);`).replace('reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter', '// ').replace('reflectedLight.directSpecular += irradiance * BRDF_GGX', '// '))
  }
  m.customProgramCacheKey = () => 'st' + px + !!mor + ms
  const o = new THREE.Mesh(g, m); o.userData.uM = uM; o.userData.uN = uN; o.receiveShadow = true; o.frustumCulled = false; return o
}

export function buildAvatar (gltf, hairBuf, hi, tx, lite) {
  const root = new THREE.Group(), model = gltf.scene, bone = {}, mesh = {}; root.add(model)
  const mats = {
    skin: skin(tx, hi.mouth),
    shirt: new THREE.MeshPhysicalMaterial({ map: tx.col, normalMap: tx.bn, normalScale: new THREE.Vector2(1.15, 1.15), roughness: .9, sheen: .3, sheenRoughness: .6, sheenColor: new THREE.Color('#dfeaff'), side: THREE.DoubleSide, envMapIntensity: .9 }),
    body: new THREE.MeshPhysicalMaterial({ map: tx.col, normalMap: tx.bn, normalScale: new THREE.Vector2(1.1, 1.1), roughness: .9, envMapIntensity: 1 }),
    teeth: new THREE.MeshPhysicalMaterial({ color: '#a89c8d', roughness: .34, clearcoat: .6, clearcoatRoughness: .15, envMapIntensity: .12 }),
    eyes: new THREE.MeshPhysicalMaterial({ map: tx.eye, color: '#ddd3cc', roughness: .3, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: .8, alphaTest: .5 }),
    lashes: new THREE.MeshStandardMaterial({ map: tx.lash, color: '#1a100c', transparent: true, depthWrite: false, side: THREE.DoubleSide, roughness: .8 }),
  }
  mats.shirt.onBeforeCompile = s => { // trama del cotone
    s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      vec2 tu=vMapUv*620.; float fw=clamp(1.15-length(fwidth(tu))*1.1,0.,1.); float th=sin(tu.x*6.28)*.5+.5, tv=sin(tu.y*6.28)*.5+.5; float slub=fract(sin(floor(tu.y)*91.7)*4375.5)*.5+fract(sin(floor(tu.x)*47.1)*8375.5)*.5; diffuseColor.rgb*=1.-fw*(.05*(1.-th*tv)+.09*(slub-.5));`)
  }
  mats.body.onBeforeCompile = s => { // pelle, scarpe e pantaloni nella stessa texture
    s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', 'float sk=smoothstep(1.25,1.7,diffuseColor.r/max(diffuseColor.b,.001))*smoothstep(.06,.14,diffuseColor.r); float sh=smoothstep(.69,.70,vMapUv.y)*(1.-sk); float roughnessFactor=mix(mix(.92,.42,sh),.52,sk);')
      .replace('#include <lights_physical_pars_fragment>', 'float SKN=0.;\n' + THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );', 'vec3 wr=vec3(.30,.13,.08)*SKN; float nl=dot(geometryNormal,directLight.direction); reflectedLight.directDiffuse += clamp((nl+wr)/((1.+wr)*(1.+wr)),0.,1.)*directLight.color*BRDF_Lambert(material.diffuseColor);'))
      .replace('#include <lights_physical_fragment>', 'SKN=sk;\n#include <lights_physical_fragment>')
  }
  mats.eyes.onBeforeCompile = s => { // ogni occhio ruota attorno al suo centro
    const p = gltf.scene.getObjectByName('m_eyes').geometry.attributes.position, c = new THREE.Vector3(); let n = 0
    for (let i = 0; i < p.count; i++) if (p.getX(i) > 0) { c.x += p.getX(i); c.y += p.getY(i); c.z += p.getZ(i); n++ } c.divideScalar(n)
    s.uniforms.uE = EYE; s.uniforms.uC = { value: c }
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec2 uE; uniform vec3 uC; vec3 gaze(vec3 v){ float c=cos(uE.x),s=sin(uE.x); v=vec3(c*v.x+s*v.z,v.y,-s*v.x+c*v.z); c=cos(uE.y); s=sin(uE.y); return vec3(v.x,c*v.y-s*v.z,s*v.y+c*v.z); }')
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal=gaze(normal);').replace('#include <begin_vertex>', 'vec3 ec=vec3(sign(position.x)*uC.x,uC.yz); vec3 transformed=ec+gaze(position-ec); vL=(position-ec)/.0125;')
    s.vertexShader = s.vertexShader.replace('uniform vec2 uE;', 'varying vec3 vL; uniform vec2 uE;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vL;').replace('#include <color_fragment>', 'diffuseColor.rgb*=mix(1.,.38,smoothstep(.05,.62,vL.y))*mix(vec3(1.),vec3(.86,.62,.58),smoothstep(.45,.95,abs(vL.x)))*mix(1.,.75,smoothstep(.3,.6,-vL.y));')
  }
  model.traverse(o => {
    if (o.isBone) bone[o.name] = o
    if (o.isMesh) { const n = o.name.replace('m_', ''); mesh[n] = o; o.material = mats[n]; o.castShadow = !['lashes', 'eyes', 'teeth'].includes(n); o.receiveShadow = true; o.frustumCulled = false; o.geometry.computeBoundingSphere() }
  })
  const [n, k] = hi.hair, [n2, k2] = hi.beard, tot = (n * k + n2 * k2) * 3, raw = new Uint16Array(hairBuf, 0, tot), mo = new Int8Array(hairBuf, tot * 2), P = new Float32Array(raw.length)
  for (let i = 0; i < raw.length; i++) P[i] = hi.lo[i % 3] + raw[i] / 65535 * (hi.hi[i % 3] - hi.lo[i % 3])
  const a = n * k * 3, hair = strands(lite ? P.subarray(0, a) : smooth(P, n, k), lite ? n >> 1 : n, lite ? k : k * 2 - 1, '#130d0a', lite ? .0004 : .00019, .22, '.00016'), nb = (n2 - hi.brows)
  const beard = strands(P.subarray(a, a + nb * k2 * 3), nb, k2, '#2b1c13', .00005, .4, '.00007', mo, hi.ms), brows = strands(P.subarray(a + nb * k2 * 3), hi.brows, k2, '#120a07', .00008, .3, '.00009', mo.subarray(nb * 18), hi.ms)
  const hg = new THREE.Group(); hg.position.fromArray(hi.offset); hg.scale.setScalar(hi.scale); hg.add(hair, beard, brows); bone.head.add(hg)
  const sp = mesh.skin.geometry.attributes.position, aH = new Float32Array(sp.count), hb = bone.head.getWorldPosition(new THREE.Vector3()).add(hg.position)
  for (let i = 0; i < sp.count; i++) {
    const x = (sp.getX(i) - hb.x) / hi.scale, y = (sp.getY(i) - hb.y) / hi.scale, z = (sp.getZ(i) - hb.z) / hi.scale; if (y < -.05) continue
    let m = 1; for (let h = 0; h < n; h += 9) { const o = h * k * 3, a = P[o] - x, b = P[o + 1] - y, c = P[o + 2] - z, d = a * a + b * b + c * c; if (d < m) m = d }
    aH[i] = 1 - THREE.MathUtils.smoothstep(Math.sqrt(m), .005, .016)
  }
  mesh.skin.geometry.setAttribute('aH', new THREE.BufferAttribute(aH, 1))
  const cap = new THREE.Mesh(new THREE.SphereGeometry(.098, 20, 14), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); cap.position.set(0, .1, -.022); cap.castShadow = true; hg.add(cap)

  // denti: l'arcata inferiore scende con la mandibola, il fondo resta in ombra
  { const g = mesh.teeth.geometry, P = g.attributes.position, I = g.index.array, key = new Map(), par = [], id = [], f = x => { while (par[x] !== x) x = par[x] = par[par[x]]; return x }
    for (let i = 0; i < P.count; i++) { const k = `${P.getX(i).toFixed(5)},${P.getY(i).toFixed(5)},${P.getZ(i).toFixed(5)}`; if (!key.has(k)) { key.set(k, key.size); par.push(par.length) } id.push(key.get(k)) }
    for (let i = 0; i < I.length; i += 3) { par[f(id[I[i]])] = f(id[I[i + 1]]); par[f(id[I[i + 1]])] = f(id[I[i + 2]]) }
    const C = {}; for (let i = 0; i < P.count; i++) { const o = C[f(id[i])] ||= { n: 0, lo: 9 }; o.n++; o.lo = Math.min(o.lo, P.getY(i) - hi.mouth[1]) }
    const aL = new Float32Array(P.count); for (let i = 0; i < P.count; i++) { const c = C[f(id[i])], y = P.getY(i) - hi.mouth[1], z = P.getZ(i) - hi.mouth[2]; aL[i] = c.n < 100 ? +(c.lo < .0034) : +(y < .005 - (z + .009) * .16); P.setY(i, P.getY(i) - (aL[i] ? .0045 : .0062)) }
    const J = []; for (let i = 0; i < I.length; i += 3) if (aL[I[i]] === aL[I[i + 1]] && aL[I[i]] === aL[I[i + 2]]) J.push(I[i], I[i + 1], I[i + 2]); g.setIndex(J) // niente pelle tirata tra le due arcate
    const aG = new Float32Array(P.count); for (let i = 0; i < P.count; i++) aG[i] = +(C[f(id[i])].n > 99); g.setAttribute('aG', new THREE.BufferAttribute(aG, 1))
    g.setAttribute('aL', new THREE.BufferAttribute(aL, 1)) }
  const cav = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshBasicMaterial({ color: '#0d0303', side: THREE.BackSide })); cav.scale.set(.042, .026, .036); cav.position.set(hi.mouth[0], hi.mouth[1] - .003, hi.mouth[2] - .043); root.updateMatrixWorld(true); root.add(cav); bone.head.attach(cav)
  const JAW = { value: new THREE.Vector2() }
  mesh.teeth.material.onBeforeCompile = q => {
    q.uniforms.uJ = JAW; q.uniforms.uMo = { value: new THREE.Vector3(...hi.mouth) }
    q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute float aL,aG; varying float vG; uniform vec2 uJ; uniform vec3 uMo; varying vec3 vD; varying float vL;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vD=position-uMo; vL=aL; vG=aG; transformed.y-=aL*(uJ.x*.006+uJ.y*.007); transformed.z-=.0015+aL*(.002+uJ.x*.004)+uJ.y*.004;')
    q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vD; varying float vL,vG;').replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb*=mix(.05,1.,smoothstep(-.034,-.012,vD.z))*mix(1.,.42,vL)*mix(vec3(1.),vec3(.34,.13,.11),vG)*mix(1.,.35,smoothstep(.008,.024,abs(vD.x)));')
  }
  const mix = new THREE.AnimationMixer(model), act = {}
  for (const c of gltf.animations) { act[c.name] = mix.clipAction(c); act[c.name].play(); act[c.name].setEffectiveWeight(0) }
  act.walk.timeScale = 0; const T = act.walk.getClip().duration
  const FROM = { base: ['talk2', 1.5], due: ['talk', 10.6], indica: ['talk', 14.2], schermo: ['show', 2] }, GE = ['talk', 'talk2', 'show'], gw = { talk: 0, talk2: 1, show: 0 }; let on = false, ge = 'talk2', idw = 0, hi_ = 0, point = 0, tOn = 0 // gesto registrato e punto da cui parte
  const arm = ['upperarm_l', 'lowerarm_l', 'hand_l', 'index_01_l'].map(n => bone[n]), aimAt = new THREE.Vector3(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion()
  // braccio che indica lo schermo, sopra al gesto registrato
  function pointTo (t, k) {
    aimAt.copy(t)
    for (const [i, g] of [[0, .8], [1, .72], [2, .5]]) {
      const a = arm[i], b = arm[i + 1]; a.updateWorldMatrix(true, true); a.getWorldPosition(v); b.getWorldPosition(v2).sub(v).normalize(); v.subVectors(aimAt, v).normalize(); if (i === 0) { v.y -= .22; v.normalize() }
      qa.setFromUnitVectors(v2, v); qb.identity().slerp(qa, g * k); a.getWorldQuaternion(qa); qa.premultiply(qb); a.parent.getWorldQuaternion(qb); a.quaternion.copy(qb.invert().multiply(qa))
    }
    arm[0].updateWorldMatrix(true, true)
  }
  let phase = 0, lastD = 0, w = 0, talk = 0, blink = 0, next = 2, lookX = 0, lookY = 0, sx = 0, sy = 0, sn = 0, lastYaw = 0, lastV = 0, time = 0
  const sw = new THREE.Vector3(), sv = new THREE.Vector3()
  const face = (n, x) => { const mi = ['smile', 'open', 'brow'].indexOf(n); if (mi >= 0) for (const b of [beard, brows]) b.userData.uM.value.setComponent(mi, x); const mj = ['tonda', 'chiusa', 'larga'].indexOf(n); if (mj >= 0) for (const b of [beard, brows]) b.userData.uN.value.setComponent(mj, x)
     for (const m of [mesh.skin, mesh.lashes, mesh.teeth]) { const i = m.morphTargetDictionary?.[n]; if (i !== undefined) m.morphTargetInfluences[i] = x } }
  // piede d'appoggio inchiodato a terra: la gamba si piega di conseguenza
  const feet = ['l', 'r'].map(s => ({ th: bone['thigh_' + s], ca: bone['calf_' + s], ft: bone['foot_' + s], ba: bone['ball_' + s], y0: bone['ball_' + s].getWorldPosition(new THREE.Vector3()).y, lock: null, off: new THREE.Vector3(), last: null }))
  const wq = b => b.getWorldQuaternion(new THREE.Quaternion()), wp = b => b.getWorldPosition(new THREE.Vector3())
  function plant (dt) {
    root.updateMatrixWorld(true)
    for (const f of feet) {
      const H = wp(f.th), K = wp(f.ca), F = wp(f.ft), b = wp(f.ba), sp = f.last ? Math.hypot(b.x - f.last.x, b.z - f.last.z) / Math.max(dt, .001) : 0; f.last = b
      const down = b.y < f.y0 + .022
      if (f.lock) { const d = Math.hypot(f.lock.x - b.x, f.lock.z - b.z); if (!down || d > .2) { if (d > .4) f.off.set(0, 0, 0); f.lock = null } else f.off.set(f.lock.x - b.x, 0, f.lock.z - b.z) }
      else { f.off.multiplyScalar(Math.exp(-dt * 7)); if (down && sp < 1.1) f.lock = b.clone().add(f.off) }
      if (f.off.lengthSq() < 1e-7) continue
      const t = F.clone().add(f.off), l1 = K.distanceTo(H), l2 = F.distanceTo(K), dir = t.clone().sub(H), d = Math.min(dir.length(), l1 + l2 - .0015); dir.normalize(); t.copy(H).addScaledVector(dir, d)
      const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), pole = K.clone().sub(H); pole.addScaledVector(dir, -pole.dot(dir)); if (pole.lengthSq() < 1e-8) continue; pole.normalize()
      const K2 = H.clone().addScaledVector(dir, a).addScaledVector(pole, Math.sqrt(Math.max(0, l1 * l1 - a * a)))
      const q1 = wq(f.th), q2 = wq(f.ca), q3 = wq(f.ft), rot = (u, w) => new THREE.Quaternion().setFromUnitVectors(u.normalize(), w.normalize())
      q1.premultiply(rot(K.clone().sub(H), K2.clone().sub(H))); q2.premultiply(rot(F.clone().sub(K), t.clone().sub(K2)))
      f.th.quaternion.copy(wq(f.th.parent).invert().multiply(q1)); f.ca.quaternion.copy(q1.clone().invert().multiply(q2)); f.ft.quaternion.copy(q2.clone().invert().multiply(q3))
    }
  }
  // accenti della voce: un picco di volume muove testa, sopracciglia e avambracci
  let media = 0, acc = 0, accV = 0, ultimo = 0, verso = 1
  function accento (dt, vo) {
    const l = vo?.parla ? vo.liv : 0; media += (l - media) * (1 - Math.exp(-dt * 2.2))
    if (l > .35 && l > media * 1.45 && time - ultimo > .42) { ultimo = time; accV += 5.5 * (.6 + Math.random() * .6); if (Math.random() < .4) verso = -verso }
    accV += (-acc * 95 - accV * 13) * dt; acc += accV * dt; return THREE.MathUtils.clamp(acc, -.25, .6)
  }
  const cycle = c => c > .5 && c % 7.5 < 2.1 // un'occhiata allo schermo, poi torna a chi guarda
  return {
    root, bone, mesh, mats, hair,
    pixel (v) { PX.value = v },
    lod (d) { const g = hair.geometry; g.setDrawRange(0, Math.floor(g.index.count / 6 * (lite ? 1 : THREE.MathUtils.clamp(1.7 - d * .3, .75, 1))) * 6) },
    fine: [beard, brows, mesh.lashes, mesh.teeth],
    hello () { hi_ = 2.6 },
    update (dt, dist, speed, present, look, name = 'base', aim = null, vo = null) {
      if (vo && !vo.parla) present = Math.min(present, vo.muto ? 0 : .35) // in silenzio sta tranquillo
      time += dt; const k = 1 - Math.exp(-dt * 7); w += (Math.min(1, Math.abs(speed) / .9) - w) * k
      if (present > .3 && !on) { on = true; tOn = time; const [g, t] = FROM[name] || FROM.base; if (talk < .3 || g !== ge) act[g].time = t; ge = g } if (present < .1) on = false
      talk += (present * (1 - w) - talk) * (1 - Math.exp(-dt * 3.2)); const tk = talk * talk * (3 - 2 * talk); hi_ = Math.max(0, hi_ - dt)
      act.walk.setEffectiveWeight(w); phase += Math.abs(dist - lastD) / (STRIDE * Math.max(.5, w)); lastD = dist; act.walk.time = phase % 1 * T
      for (const g of GE) { gw[g] += ((g === ge ? 1 : 0) - gw[g]) * (1 - Math.exp(-dt * 3)); act[g].setEffectiveWeight((1 - w) * tk * gw[g]) }
      if (act[ge].time > act[ge].getClip().duration - 1.8) { const k = GE.filter(g => g !== ge && gw[g] < .05); if (k.length) { ge = k[Math.floor(Math.random() * k.length)]; act[ge].time = 1.5 } } // a fine registrazione sfuma in un altro gesto
      idw = .5 + .5 * Math.sin(time * .16); act.idle.setEffectiveWeight((1 - w) * (1 - tk) * idw); act.idle2.setEffectiveWeight((1 - w) * (1 - tk) * (1 - idw)); mix.update(dt)
      // respiro: torace e spalle non sono mai fermi
      const br = Math.sin(time * 1.55) * .012; bone.spine_03.quaternion.multiply(Q(0, 0, br)); 
      const cyc = time - tOn, pk = aim ? THREE.MathUtils.smoothstep(cyc, .3, 1.1) * (1 - THREE.MathUtils.smoothstep(cyc % 11, 4.2, 5.4)) : 0; point += (pk * (1 - w) - point) * (1 - Math.exp(-dt * 5)); if (aim) aimAt.copy(aim); if (point > .01) { root.updateMatrixWorld(true); pointTo(aim || aimAt, point) }
      const ac_ = accento(Math.min(dt, .034), vo); if (vo) { bone.spine_03.quaternion.multiply(Q(ac_ * .035, ac_ * .03 * verso, 0)); for (const n of ['lowerarm_l', 'lowerarm_r']) bone[n].quaternion.multiply(Q(0, 0, ac_ * .16 * (1 - point) * (1 - w))) }
      plant(dt)
      // sguardo verso la camera, con limiti umani
      root.updateWorldMatrix(true, false); const toTv = aim && (cycle(time - tOn)); v.copy(toTv ? aim : look); root.worldToLocal(v); v2.set(0, 1.69, .08); v.sub(v2)
      const front = v.z > .15, ty = front ? THREE.MathUtils.clamp(Math.atan2(v.x, v.z), -1.1, 1.1) : 0, txx = front ? THREE.MathUtils.clamp(-Math.atan2(v.y, Math.hypot(v.x, v.z)), -.35, .35) : 0, am = .5 + .5 * (1 - w)
      // testa: parte dalla registrazione e si orienta verso chi guarda, collo compreso
      lookY += (ty - lookY) * (1 - Math.exp(-dt * 5)); lookX += (txx - lookX) * (1 - Math.exp(-dt * 5)); const cenno = vo ? acc * .17 : 0
      let hy = 0, hx = 0; const want = Q(0, lookY, 0).multiply(Q(lookX + cenno, 0, vo ? acc * .05 * verso : 0))
      for (const [b, g] of [[bone.neck_01, .4], [bone.head, .72]]) {
        const pq = new THREE.Quaternion(); for (let o = b.parent; o && o.isBone; o = o.parent) pq.premultiply(o.quaternion)
        const cur = pq.clone().multiply(b.quaternion); cur.slerp(want, g * am); b.quaternion.copy(pq.invert().multiply(cur)); v.set(0, 0, 1).applyQuaternion(cur); hy = Math.atan2(v.x, v.z); hx = -Math.asin(THREE.MathUtils.clamp(v.y, -1, 1))
      }
      // occhi: arrivano prima della testa, con piccoli scatti
      if (time > sn) { sn = time + .5 + Math.random() * 1.8; sx = (Math.random() - .5) * .09; sy = (Math.random() - .5) * .05 }
      EYE.value.x += (THREE.MathUtils.clamp(ty - hy, -.42, .42) + sx - EYE.value.x) * (1 - Math.exp(-dt * 22)); EYE.value.y += (THREE.MathUtils.clamp(txx - hx, -.2, .2) + sy - EYE.value.y) * (1 - Math.exp(-dt * 22))
      // capelli: una molla che reagisce a passo, partenze e girate
      const yw = root.rotation.y - lastYaw, ac = (speed - lastV) / Math.max(dt, .001); lastYaw = root.rotation.y; lastV = speed; const ph = act.walk.time / T * Math.PI * 4
      v2.set(THREE.MathUtils.clamp(-yw / Math.max(dt, .001) * .006, -.014, .014), Math.sin(ph) * .0035 * w, THREE.MathUtils.clamp(-ac * .0016, -.006, .006) - .004 * w); sv.addScaledVector(sw, -110 * dt).addScaledVector(v2, 110 * dt).multiplyScalar(Math.exp(-dt * 7)); sw.addScaledVector(sv, dt); SW.value.copy(sw)
      if (time > next) { blink = 1; next = time + 2.2 + Math.random() * 3.4 } blink = Math.max(0, blink - dt * 6.5); const b = Math.sin(Math.min(1, blink) * Math.PI)
      face('blinkL', b); face('blinkR', b); // espressione viva: il sorriso va e viene, la bocca si muove a frasi con pause
      const wave = Math.sin(time * .43) * .5 + Math.sin(time * .71 + 2) * .5, phrase = THREE.MathUtils.smoothstep(Math.sin(time * .9) + Math.sin(time * .37 + 1) * .6, -.25, .35), syl = Math.max(0, Math.sin(time * 13.1) * .45 + Math.sin(time * 8.3 + 1) * .4 + Math.sin(time * 4.7) * .3)
      face('smile', .01 + .03 * wave + .03 * (1 - phrase) + .3 * Math.min(1, hi_ * 1.6)); const LB = vo?.bocca; if (LB) { face('tonda', LB[2]); face('chiusa', LB[3]); face('larga', LB[1]) } JAW.value.set(LB ? LB[0] : 0, LB ? LB[2] : 0); face('open', LB ? LB[0] : talk * phrase * syl * .22); face('brow', (vo ? Math.max(0, acc) * 1.1 : 0) + .4 * Math.min(1, hi_) * Math.max(0, Math.sin(hi_ * 3)) + .02 + (vo ? .1 : 1) * talk * .3 * THREE.MathUtils.smoothstep(Math.sin(time * 1.1) + Math.sin(time * .53), .5, 1.5))
    },
  }
}
