// sets/reef31_lib.js — generator reef loop31 (dari uji_reef31.js prep, diintegrasikan builder31).
// Dipakai sets/reef_bajo.js + film.js waterBottom. Murni fungsi t,
// seeded rng + fbm dari core/util.js, three 0.170, tanpa library baru,
// tanpa Math.random/Date/state antar-frame.
// Isi: (1) karang bercabang melengkung, kipas gorgonian ber-anastomosis,
// meja ber-branchlet+strut, batu fbm 4 varian; (2) pasir riak vertex-color
// + normalMap heightTex, dasar air shader caustic/foam-lace analitik,
// partikel snow+bubble pure-t, lamun berumpun; (3) stats() untuk ukur
// segmen/tri/draw-call/bbox di node (qc/loop31_prep_measure.mjs).
import * as THREE from 'three';
import { rng, fbm, hash2, heightTex, per, poisson2D, clamp } from '../core/util.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const matte = (c, r = .92) => new THREE.MeshStandardMaterial({ color: c, roughness: r, envMapIntensity: .45 });

// palet desaturasi (sat HSL diukur harness; target tak ada >0,55, mean <0,35)
export const PALETTE = {
  stagBase: '#6e5638', stagTip: '#b89a6e',
  fan: '#4e3342', fanTip: '#a87e88', table: '#4c5c38', tableTip: '#b9c08e', // loop46 table gelap tip desat lawan pasir
  rockA: '#6e6252', rockB: '#8d7c5e', sandCrest: '#b3a075', sandTrough: '#77694c',
  lamun: '#4d6a58', water: '#3a6b70',
};

// instanced tapered segments [{a,b,r0,r1,col}] -> 1 draw call
function segMesh(segs, radial = 7) {
  const geo = new THREE.CylinderGeometry(.62, 1, 1, radial, 1, true); geo.translate(0, .5, 0); // loop35 segMesh tirus sejati r1=.62r0
  const inst = new THREE.InstancedMesh(geo, matte('#ffffff', .9), Math.max(1, segs.length));
  const o = new THREE.Object3D(), up = V(0, 1, 0), d = new THREE.Vector3();
  segs.forEach((s, i) => { d.subVectors(s.b, s.a); const len = d.length() || 1e-4;
    o.position.copy(s.a); o.quaternion.setFromUnitVectors(up, d.normalize());
    // loop35 tirus sejati geo r1=.62r0, skala x/z=r0 pangkal, ujung .62r0.
    o.scale.set(s.r0, len, s.r0); o.updateMatrix(); inst.setMatrixAt(i, o.matrix);
    inst.setColorAt(i, s.col); });
  inst.count = segs.length; inst.receiveShadow = true;
  return { mesh: inst, tris: segs.length * radial * 2 };
}
function tipMesh(tips) { // [{p,r,col}]
  const inst = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), matte('#ffffff', .85), Math.max(1, tips.length));
  const o = new THREE.Object3D();
  tips.forEach((t, i) => { o.position.copy(t.p); o.quaternion.identity();
    o.scale.setScalar(t.r); o.updateMatrix(); inst.setMatrixAt(i, o.matrix); inst.setColorAt(i, t.col); });
  inst.count = tips.length;
  return { mesh: inst, tris: tips.length * 20 };
}
const lerpCol = (a, b, u) => new THREE.Color(a).lerp(new THREE.Color(b), u);

// ── 1a. bercabang: rekursi melengkung (2 sub-segmen/cabang, bend tegak lurus),
// sudut cabang 24–44°, internode memendek, radius tirus 0,66/level,
// bias ke atas (fototropisme), cap segmen keras. Beda dari reef_bajo grow():
// cabang lurus depth3 + manik ujung terpisah warna sama.
export function branchingCoral(seed = 3101, { stems = 6, depth = 3, cap = 360, scale = 1 } = {}) {
  const rnd = rng(seed), segs = [], tips = [];
  const grow = (base, dir, len, rad, d, hue) => {
    if (segs.length >= cap) { tips.push({ p: base, r: rad * 1.15, col: lerpCol(PALETTE.stagBase, PALETTE.stagTip, .85) }); return; }
    // lengkung: titik tengah digeser tegak lurus arah
    const perp = V(dir.y, -dir.x, dir.z * .5).normalize();
    const mid = base.clone().addScaledVector(dir, len * .52)
      .addScaledVector(perp, (rnd() - .5) * len * .22);
    const endDir = dir.clone(); endDir.x += (rnd() - .5) * .35; endDir.z += (rnd() - .5) * .35;
    endDir.y += .12; endDir.normalize(); // bias naik
    const end = mid.clone().addScaledVector(endDir, len * .48);
    const u = 1 - d / (depth + 1);
    const col = lerpCol(PALETTE.stagBase, PALETTE.stagTip, u * .8 + hue * .15);
    segs.push({ a: base, b: mid, r0: rad, col });
    segs.push({ a: mid, b: end, r0: rad * .92, col }); // loop31 ruas kontinu bukan bambu
    if (d <= 0) { tips.push({ p: end, r: rad * .95, col: lerpCol(PALETTE.stagBase, PALETTE.stagTip, .65) }); return; } // loop31 ujung terang dibatasi
    const n = d === depth ? 3 : (rnd() < .78 ? 2 : 3);
    for (let i = 0; i < n; i++) {
      const ang = (.42 + rnd() * .35) * (i === 0 ? .45 : 1); // 24–44°, satu pemimpin
      const ax = V(rnd() - .5, rnd() - .5, rnd() - .5).cross(endDir).normalize();
      const nd = endDir.clone().applyAxisAngle(ax, ang * (i % 2 ? 1 : -1) * (0.7 + rnd() * .6));
      nd.y = Math.abs(nd.y) * .9 + .25; nd.normalize();
      grow(end, nd, len * (.60 + rnd() * .16), rad * .66, d - 1, hue);
    }
  };
  for (let i = 0; i < stems; i++) {
    const a = i / stems * Math.PI * 2 + rnd() * .6, rr = .16 * scale * (i ? 1 : .3);
    grow(V(Math.cos(a) * rr, 0, Math.sin(a) * rr),
      V((rnd() - .5) * .55, 1, (rnd() - .5) * .55).normalize(),
      .34 * scale, .040 * scale, depth, rnd());
  }
  const g = new THREE.Group(), s = segMesh(segs), t = tipMesh(tips);
  g.add(s.mesh, t.mesh);
  return { group: g, stats: { kind: 'branching', segments: segs.length, tips: tips.length, tris: s.tris + t.tris, drawCalls: 2 } };
}

// ── 1b. kipas gorgonian: rekursi planar dikotom + anastomosis (jembatan
// antar node sedepth berdekatan) + warp fbm keluar bidang. Bentuk ini
// BELUM ADA di reef_bajo (audit: belum ada kipas terbaca).
export function seaFan(seed = 3102, { depth = 6, cap = 520, scale = 1 } = {}) { // loop42 fan lattice bidang 19 rusuk 7 level bbox iter11 sama
  const rnd = rng(seed), segs = [], tips = [], R = 1.005 * scale, FR = [.16, .30, .44, .58, .72, .86, 1.00], nodes = [];
  for (let i = 0; i < 19; i++) { const ang = -.84 + i * (1.68 / 18) + (rnd() - .5) * .085 + (((i * 37) % 10) / 10 - .5) * .09, rib = [];
    for (const fr of FR) { const rr = R * fr * (1 + (rnd() - .5) * .15);
      rib.push(V(Math.sin(ang) * rr, Math.cos(ang) * rr * .95, (fbm(i * .37 + seed * .01, fr * 2.1, 3) - .5) * .17)); } // loop55 fan warp z organik kipas berlubang bukan jaring raket
    nodes.push(rib); }
  for (let i = 0; i < 19; i++) { let prev = V(0, 0, 0); const ribK = .85 + rnd() * .30; // loop46 fan faktor nilai per rusuk
    for (let lv = 0; lv < 7; lv++) { const fr = FR[lv];
      segs.push({ a: prev, b: nodes[i][lv], r0: .020 + (.007 - .020) * fr, col: lerpCol(PALETTE.fan, PALETTE.fanTip, fr * .42).multiplyScalar(ribK) }); // loop55 rusuk fan nilai turun organik per rusuk
      prev = nodes[i][lv]; }
    tips.push({ p: nodes[i][6], r: .006, col: lerpCol(PALETTE.fan, PALETTE.fanTip, .40) }); } // loop55 tip rim fan nilai turun
  let bridges = 0;
  for (let lv = 0; lv < 7; lv++) for (let i = 0; i < 18; i++) { if (lv < 6 && ((i * 31 + lv * 17) % 10) < 2) continue;
    segs.push({ a: nodes[i][lv], b: nodes[i + 1][Math.min(6, lv + (((i * 13 + lv * 7) % 10) < 3 ? 1 : 0))], r0: (lv === 6 ? .008 : .0030 + .0005 * lv) * (.80 + ((i * 23 + lv * 11) % 10) / 10 * .45), col: lerpCol(PALETTE.fan, PALETTE.fanTip, (lv < 3 ? .14 : lv < 6 ? .22 : .34) * (.85 + ((i * 31 + lv * 17) % 10) / 10 * .30)) }); bridges++; } // loop55 fan bridges hash lubang organik nilai turun bukan jaring
  for (const bx of [-.05, 0, .05]) segs.push({ a: V(bx, -.02, 0), b: V(0, .16, 0), r0: .030, col: lerpCol(PALETTE.fan, PALETTE.fanTip, .1) }); // loop42 tiga akar pendek satu pangkal bukan batang pohon
  const g = new THREE.Group(), s = segMesh(segs, 5), t = tipMesh(tips);
  g.add(s.mesh, t.mesh);
  return { group: g, stats: { kind: 'seaFan', segments: segs.length, bridges, tips: tips.length, tris: s.tris + t.tris, drawCalls: 2 } };
}

// ── 1c. meja: piringan rim fbm tak rata + branchlet vertikal rapat di atas
// (tekstur polip skala bentuk, bukan cakram mulus) + 6 strut bercabang di
// bawah (bukan tiang tunggal jamur). r tetap <=0,95 spec lama.
export function tableCoral(seed = 3103, { r = .88, branchlets = 110 } = {}) {
  const rnd = rng(seed), g = new THREE.Group();
  const topGeo = new THREE.CylinderGeometry(r, r * .80, .11, 44, 1); // loop41 cakram table tebal tegas
  { const p = topGeo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), rr = Math.hypot(x, z);
      if (rr > r * .45) { const a = Math.atan2(z, x);
        const j = 1 + (fbm(Math.cos(a) * 2.4 + seed * .01, Math.sin(a) * 2.4, 3) - .5) * .30;
        p.setX(i, x * j); p.setZ(i, z * j); }
      if (p.getY(i) > 0) p.setY(i, p.getY(i) + (fbm(x * 3.1, z * 3.1, 3) - .5) * .045); }
    topGeo.computeVertexNormals(); }
  const top = new THREE.Mesh(topGeo, matte(PALETTE.table, .94));
  top.position.y = .58; top.scale.z = .82; top.receiveShadow = true; g.add(top);
  // branchlet atas: titik poisson di cakram, tinggi fbm (koloni hidup)
  const pts = poisson2D(rnd, branchlets, 2, 2, .115, (x, y) => Math.hypot(x - 1, y - 1) > .94);
  const segs = [], tips = [];
  for (const [px, pz] of pts) {
    const x = (px - 1) * r, z = (pz - 1) * r * .82;
    const h = (.05 + fbm(x * 4 + seed * .01, z * 4, 3) * .085) * .6; // loop41 branchlet table pendek bukan paku
    const lean = V((rnd() - .5) * .3, 1, (rnd() - .5) * .3).normalize();
    const a = V(x, .60, z), b = a.clone().addScaledVector(lean, h);
    segs.push({ a, b, r0: .018, col: lerpCol(PALETTE.table, PALETTE.tableTip, rnd() * .55) }); // loop41 branchlet table gemuk tip redam
    tips.push({ p: b, r: .010, col: lerpCol(PALETTE.table, PALETTE.tableTip, .35) }); // loop46 table tip desat bukan paku putih
  }
  // strut bawah bercabang
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2 + rnd() * .5;
    const foot = V(Math.cos(a) * r * .22, 0, Math.sin(a) * r * .18);
    const knee = V(Math.cos(a) * r * .48, .30 + rnd() * .08, Math.sin(a) * r * .40);
    const head = V(Math.cos(a) * r * .72, .545, Math.sin(a) * r * .60);
    const col = lerpCol(PALETTE.table, PALETTE.rockA, .25).multiplyScalar(.52); // loop46 strut table gelap tegas lawan pasir
    segs.push({ a: foot, b: knee, r0: .078, col }, { a: knee, b: head, r0: .054, col }); // loop42 strut table tegas terbaca
  }
  const s = segMesh(segs, 6), t = tipMesh(tips);
  g.add(s.mesh, t.mesh);
  return { group: g, stats: { kind: 'table', segments: segs.length, branchlets: pts.length, tips: tips.length,
    tris: s.tris + t.tris + 44 * 4, drawCalls: 3 } };
}

// ── 1d. batu/karang masif fbm: 4 varian seed, ridged+fbm, alas rata,
// vertex-color cekungan gelap/puncak terang (bukan bola otak berulang).
export function rockCoral(seed = 3104, { r = .5 } = {}) {
  const geo = new THREE.SphereGeometry(r, 30, 22);
  const p = geo.attributes.position, cols = [];
  const cA = new THREE.Color(PALETTE.rockA), cB = new THREE.Color(PALETTE.rockB), tmp = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const n = (fbm(x * 4.2 + seed * .013, y * 4.2 + z * 2.6, 4) + fbm(z * 5.1, x * 5.1 + seed * .007, 3)) / 2;
    const ridge = 1 - Math.abs(2 * fbm(x * 7 + seed * .02, z * 7 - y * 3, 3) - 1);
    const k = 1 + (n - .5) * .42 + (ridge - .5) * .13;
    let ny = y * k * .78; if (ny < -r * .52) ny = -r * .52 + (ny + r * .52) * .15; // alas rata
    p.setXYZ(i, x * k, ny, z * k * .9);
    tmp.copy(cA).lerp(cB, clamp(n * 1.15 - .08)).multiplyScalar(.82 + clamp(y / r * .5 + .5) * .30);
    cols.push(tmp.r, tmp.g, tmp.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .96, envMapIntensity: .4 }));
  m.receiveShadow = true;
  const g = new THREE.Group(); g.add(m);
  return { group: g, stats: { kind: 'rock', segments: 0, tips: 0, tris: 30 * 22 * 2, drawCalls: 1 } };
}

// ── 2a. pasir: riak asimetris ter-warp fbm di geometri + vertex-color
// puncak/lembah/speckle hash + normalMap periodik heightTex (tanpa canvas,
// tanpa seam). Mengganti bidang polos tengah frame (veto audit1).
export function sandPatch(seed = 3105, { w = 18, d = 13 } = {}) {
  const geo = new THREE.PlaneGeometry(w, d, 110, 62);
  const p = geo.attributes.position, cols = [];
  const crest = new THREE.Color(PALETTE.sandCrest), trough = new THREE.Color(PALETTE.sandTrough), tmp = new THREE.Color();
  const ripple = (x, y) => {
    const warp = (fbm(x * .55 + seed * .01, y * .55, 3) - .5) * 1.5;
    const ph = (x * .82 + y * .38 + warp) * 4.4;
    const s = Math.sin(ph); return Math.sign(s) * Math.pow(Math.abs(s), .72); // puncak tajam, lembah lebar
  };
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), rp = ripple(x, y);
    const dune = (fbm(x * .34 + 9, y * .34, 3) - .5) * .30;
    p.setZ(i, rp * .055 + dune);
    const sp = hash2(Math.round(x * 37), Math.round(y * 37));
    tmp.copy(trough).lerp(crest, clamp(.5 + rp * .62 + dune * .8)).multiplyScalar(.94 + sp * .11);
    cols.push(tmp.r, tmp.g, tmp.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  geo.computeVertexNormals();
  const hfn = per((x, y) => .5 + .5 * Math.sin((x * .82 + y * .38) * 26 + (fbm(x * 3, y * 3, 3) - .5) * 5), 1);
  const { normalMap } = heightTex(256, hfn, 1.5, [7, 4]);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
    vertexColors: true, normalMap, normalScale: new THREE.Vector2(.95, .95),
    roughness: .97, envMapIntensity: .35 }));
  m.rotation.x = -Math.PI / 2; m.receiveShadow = true;
  const g = new THREE.Group(); g.add(m);
  return { group: g, stats: { kind: 'sand', segments: 0, tips: 0, tris: 110 * 62 * 2, drawCalls: 1 } };
}

// ── 2b. dasar air (Kal9/Kal14/Kal18/Kal19): shader analitik murni uT —
// caustic voronoi F2-F1 dua skala + foam lace erosi threshold menurut
// fase (teknik github_water Ultra-Water ditulis ulang, bukan salin kode),
// alpha dibatasi <=0,5. Bukan bidang cyan polos, bukan sim stateful.
export function waterBottom() {
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uT: { value: 0 }, uMul: { value: 1 } },
    vertexShader: `varying vec2 vUv; varying vec3 vW;
      void main(){ vUv = uv; vec4 wp = modelMatrix * vec4(position,1.0); vW = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: `varying vec2 vUv; varying vec3 vW; uniform float uT; uniform float uMul;
      vec2 hash22(vec2 p){ p = vec2(dot(p,vec2(127.1,311.7)), dot(p,vec2(269.5,183.3)));
        return fract(sin(p)*43758.5453); }
      float voroEdge(vec2 p, float t){
        vec2 ip = floor(p), fp = fract(p); float f1 = 8.0, f2 = 8.0;
        for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
          vec2 g = vec2(float(i),float(j));
          vec2 o = hash22(ip+g); o = 0.5 + 0.42*sin(t*0.7 + 6.2831*o);
          float d = length(g + o - fp);
          if(d < f1){ f2 = f1; f1 = d; } else if(d < f2){ f2 = d; } }
        return f2 - f1; }
      float vnoise(vec2 p){ vec2 ip = floor(p), fp = fract(p);
        fp = fp*fp*(3.0-2.0*fp);
        float a = hash22(ip).x, b = hash22(ip+vec2(1,0)).x;
        float c = hash22(ip+vec2(0,1)).x, d = hash22(ip+vec2(1,1)).x;
        return mix(mix(a,b,fp.x), mix(c,d,fp.x), fp.y); }
      void main(){
        vec2 p = vW.xz * 1.35 + vec2(vnoise(vW.xz*0.7+uT*0.03), vnoise(vW.xz*0.7+7.3-uT*0.02))*1.4;
        float e1 = voroEdge(p, uT);
        float e2 = voroEdge(p*2.7 + 13.1, uT*1.3);
        float caust = pow(clamp(1.0 - e1*2.6, 0.0, 1.0), 3.0)*0.75
                    + pow(clamp(1.0 - e2*3.2, 0.0, 1.0), 3.0)*0.45;
        float laceN = vnoise(p*3.4 + uT*0.05)*0.6 + vnoise(p*8.5 - uT*0.08)*0.4;
        float erode = 0.62 + 0.16*sin(uT*0.45 + vW.x*0.35); // lace berlubang <-> utuh
        float foam = smoothstep(erode, erode+0.10, laceN + caust*0.18);
        vec3 deep = vec3(0.10,0.34,0.38), lite = vec3(0.45,0.72,0.72);
        vec3 col = mix(deep, lite, clamp(caust,0.0,1.0)*0.8 + foam*0.35);
        col = mix(col, vec3(0.85,0.90,0.86), foam*0.38);
        float alpha = clamp((0.08 + caust*0.07 + foam*0.08) * uMul, 0.0, 0.42); // loop31iter6 dasar air alpha pola besar
        gl_FragColor = vec4(col, alpha); }`,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(18, 10, 1, 1), mat);
  m.rotation.x = -Math.PI / 2; m.renderOrder = 3;
  const g = new THREE.Group(); g.add(m);
  return { group: g, material: mat, stats: { kind: 'waterBottom', segments: 0, tips: 0, tris: 2, drawCalls: 1 } };
}

// ── 2c. partikel air pure-t: marine snow lambat + gelembung naik wrap.
// Posisi = f(t) saja (mod), seek aman. Ukuran/opacity dibatasi anti-crowding.
export function waterParticles(seed = 3106, { snow = 240, bubbles = 80 } = {}) {
  const rnd = rng(seed), g = new THREE.Group();
  const spr = (() => { const n = 32, d = new Uint8Array(n*n*4);
    for (let y=0;y<n;y++) for (let x=0;x<n;x++){ const r=Math.hypot(x-n/2,y-n/2)/(n/2);
      const a=Math.max(0,1-r); const i=(y*n+x)*4; d[i]=d[i+1]=d[i+2]=255; d[i+3]=a*a*255; }
    const t=new THREE.DataTexture(d,n,n); t.needsUpdate=true; return t; })();
  const mk = (n, size, col, op) => {
    const base = new Float32Array(n * 3), pos = new Float32Array(n * 3), ph = new Float32Array(n);
    for (let i = 0; i < n; i++) { base[i*3] = -6 + rnd()*12; base[i*3+1] = rnd(); base[i*3+2] = -2 + rnd()*6.5; ph[i] = rnd()*6.28; }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: col, size,
      transparent: true, opacity: op, depthWrite: false, sizeAttenuation: true, map: spr, alphaTest: .01 }));
    pts.renderOrder = 4; g.add(pts);
    return { base, pos, ph, geo, n };
  };
  const sn = mk(snow, .018, '#d8e4dc', .34), bb = mk(bubbles, .030, '#e8f2ee', .42);
  const update = t => {
    for (let i = 0; i < sn.n; i++) {
      sn.pos[i*3]   = sn.base[i*3] + Math.sin(t*.13 + sn.ph[i])*.22;
      sn.pos[i*3+1] = -3.05 + ((sn.base[i*3+1] + t*.008) % 1) * 3.0;
      sn.pos[i*3+2] = sn.base[i*3+2] + Math.cos(t*.10 + sn.ph[i])*.15;
    }
    sn.geo.attributes.position.needsUpdate = true;
    for (let i = 0; i < bb.n; i++) {
      const u = (bb.base[i*3+1] + t*.055) % 1;
      bb.pos[i*3]   = bb.base[i*3]*.55 + Math.sin(t*1.7 + bb.ph[i] + u*9)*.05;
      bb.pos[i*3+1] = -3.05 + u * 3.0;
      bb.pos[i*3+2] = bb.base[i*3+2];
    }
    bb.geo.attributes.position.needsUpdate = true;
  };
  update(0);
  return { group: g, update, stats: { kind: 'particles', segments: 0, tips: 0, tris: 0, drawCalls: 2, snow, bubbles } };
}

// ── lamun berumpun: pusat rumpun poisson, 7–11 bilah/rumpun melengkung
// searah arus (bukan tongkat acak menyilang lane). Cap total bilah tertulis.
export function seagrassClumps(seed = 3107, { clumps = 14, cap = 150 } = {}) {
  const rnd = rng(seed);
  const blade = new THREE.PlaneGeometry(.055, 1, 1, 5); blade.translate(0, .5, 0);
  { const p = blade.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i);
      p.setZ(i, y*y*.42); p.setX(i, p.getX(i)*(1-y*.6)); }
    blade.computeVertexNormals(); }
  const centers = poisson2D(rnd, clumps, 9, 3.4, .85, (x, y) => Math.abs(x-4.5) < 1.5 && y > 1.2);
  const inst = new THREE.InstancedMesh(blade,
    new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .9, side: THREE.DoubleSide, envMapIntensity: .4 }), cap);
  const o = new THREE.Object3D(); let n = 0;
  const base = new THREE.Color(PALETTE.lamun), tmp = new THREE.Color();
  for (const [cx, cz] of centers) {
    const blades = 7 + Math.floor(rnd()*5), lean = (rnd()-.5)*.35;
    for (let i = 0; i < blades && n < cap; i++, n++) {
      o.position.set(-4.5+cx+(rnd()-.5)*.30, 0, cz+(rnd()-.5)*.30);
      o.rotation.set(lean+(rnd()-.5)*.18, rnd()*Math.PI, (rnd()-.5)*.22);
      o.scale.set(.8+rnd()*.5, .34+rnd()*.30, 1); o.updateMatrix();
      inst.setMatrixAt(n, o.matrix);
      inst.setColorAt(n, tmp.copy(base).offsetHSL((rnd()-.5)*.03, (rnd()-.5)*.10, (rnd()-.5)*.07));
    }
  }
  inst.count = n; inst.receiveShadow = true;
  const g = new THREE.Group(); g.add(inst);
  return { group: g, stats: { kind: 'seagrass', segments: 0, tips: 0, tris: n*10, drawCalls: 1, clumps: centers.length, blades: n } };
}

export function allStats() {
  const parts = [branchingCoral(), seaFan(), tableCoral(), rockCoral(3104), rockCoral(3204),
    sandPatch(), waterBottom(), waterParticles(), seagrassClumps()];
  const tot = parts.reduce((a, p) => ({ tris: a.tris + p.stats.tris,
    drawCalls: a.drawCalls + p.stats.drawCalls, segments: a.segments + (p.stats.segments||0) }),
    { tris: 0, drawCalls: 0, segments: 0 });
  const bbox = parts.map(p => { const b = new THREE.Box3().setFromObject(p.group);
    return { kind: p.stats.kind, size: b.getSize(new THREE.Vector3()).toArray().map(x => +x.toFixed(2)) }; });
  return { parts: parts.map(p => p.stats), total: tot, bbox, palette: PALETTE };
}

