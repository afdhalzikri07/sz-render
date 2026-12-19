// kit/step_water.js — efek langkah/kaki di air berfase (acting_air/efek_air.md).
// Murni fungsi t: tanpa Math.random, tanpa state antar-frame; hash dari indeks.
// Fase per peristiwa: 0 pendekatan (bayangan/meniskus, age<0) · 1 mahkota lace +
// tetes balistik (0–.22 dtk) · 2 kerah busa/wake/gelembung (kaki tumpuan, lewat
// feet) · 3 sheet sol + tetesan jatuh (age .18–.5) · 4 riak 3 cincin busur putus
// elips (.03–1.4) · 5 busa sisa lace (.15–2.2) · 6 basah kaki + jejak dek.
// events: [{ t0, pos:[x,y,z] (y = permukaan), yaw, v, kind:'wade'|'deck'|'kick'|'rise', k, seed }]
// feet:   [{ ank:Vector3, kn:Vector3, fd:Vector3, wet:0..1, surfY }] — kerah/blob/streak/manik betis.
// Bahasa air: lace alpha berlubang (bukan torus utuh/bola diam), tetes .8–2.2 cm,
// opacity puncak <= .55 kecuali tetes .45–.65.
import * as THREE from 'three';

const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, u) => a + (b - a) * u;
const hh = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const sst = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };

function laceTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d'); x.clearRect(0, 0, 256, 256);
  let sd = 9182; const rnd = () => (sd = (sd * 1103515245 + 12345) % 2147483648) / 2147483648;
  // gumpalan lace: cincin tak beraturan + lubang; alpha tak pernah penuh
  for (let i = 0; i < 900; i++) {
    const a = rnd() * TAU, r = Math.pow(rnd(), .55) * 118, px = 128 + Math.cos(a) * r, py = 128 + Math.sin(a) * r * .92;
    const rad = 2 + rnd() * 9 * (1 - r / 150);
    const g = x.createRadialGradient(px, py, 0, px, py, rad);
    const al = .10 + rnd() * .30 * (1 - r / 140);
    g.addColorStop(0, `rgba(255,255,255,${al})`); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.beginPath(); x.arc(px, py, rad, 0, TAU); x.fill();
  }
  x.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 260; i++) {
    const a = rnd() * TAU, r = Math.pow(rnd(), .7) * 112, px = 128 + Math.cos(a) * r, py = 128 + Math.sin(a) * r;
    x.beginPath(); x.arc(px, py, 1.5 + rnd() * 6, 0, TAU); x.fill();
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}
function ringTexture() {
  // cincin busur putus: alpha hanya 70–85% keliling, tepi lace
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d'); x.clearRect(0, 0, 256, 256);
  let sd = 4711; const rnd = () => (sd = (sd * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = 0; i < 520; i++) {
    const a = rnd() * TAU;
    if (Math.sin(a * 3 + 1.7) > .55 && rnd() < .8) continue;           // celah busur
    if (Math.sin(a * 7 + .4) > .82) continue;
    const r = 104 + (rnd() - .5) * 16, px = 128 + Math.cos(a) * r, py = 128 + Math.sin(a) * r;
    const rad = 2.5 + rnd() * 7;
    const g = x.createRadialGradient(px, py, 0, px, py, rad);
    g.addColorStop(0, `rgba(255,255,255,${.16 + rnd() * .34})`); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.beginPath(); x.arc(px, py, rad, 0, TAU); x.fill();
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}
function footTexture() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128;
  const x = c.getContext('2d'); x.clearRect(0, 0, 64, 128);
  const blob = (px, py, rx, ry, al) => { const g = x.createRadialGradient(px, py, 0, px, py, rx);
    g.addColorStop(0, `rgba(255,255,255,${al})`); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.save(); x.translate(px, py); x.scale(1, ry / rx); x.translate(-px, -py);
    x.fillStyle = g; x.beginPath(); x.arc(px, py, rx, 0, TAU); x.fill(); x.restore(); };
  blob(32, 40, 24, 38, .85); blob(32, 102, 18, 20, .7);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
}

export function stepWater(ctx, { sea = null } = {}) {
  const group = new THREE.Group(); ctx.scene.add(group);
  const lace = laceTexture(), ring = ringTexture(), footTex = footTexture();
  const alphaMat = (opts, key) => {
    const m = ctx.keepAlpha(new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, ...opts }));
    m.onBeforeCompile = sh => {
      sh.vertexShader = 'attribute float aA; varying float vA;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vA = aA;');
      sh.fragmentShader = 'varying float vA;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.a *= vA;');
    };
    m.customProgramCacheKey = () => key; return m;
  };
  const mkInst = (geo, mat, n, order) => {
    const a = new THREE.InstancedBufferAttribute(new Float32Array(n), 1); geo.setAttribute('aA', a);
    const m = new THREE.InstancedMesh(geo, mat, n);
    m.frustumCulled = false; m.castShadow = m.receiveShadow = false; m.renderOrder = order;
    group.add(m); return { m, a, n };
  };
  const dropMat = alphaMat({ color: '#eef8f2' }, 'sz_sw_drop');
  const laceMat = alphaMat({ map: lace, color: '#f2faf4' }, 'sz_sw_lace');
  const ringMat = alphaMat({ map: ring, color: '#eaf6f0' }, 'sz_sw_ring');
  const crownMat = alphaMat({ map: lace, color: '#f4fbf4', side: THREE.DoubleSide }, 'sz_sw_crown');
  const footMat = alphaMat({ map: footTex, color: '#17383e' }, 'sz_sw_foot');
  const drops = mkInst(new THREE.SphereGeometry(1, 7, 5), dropMat, 1100, 6);
  const bubbleMat = alphaMat({ color: '#dff2f2' }, 'sz_sw_bubble');
  const bubbles = mkInst(new THREE.SphereGeometry(1, 8, 6), bubbleMat, 240, 6);
  const crowns = mkInst(new THREE.CylinderGeometry(1, .72, 1, 20, 1, true), crownMat, 14, 6);
  const ripples = mkInst(new THREE.PlaneGeometry(2, 2), ringMat, 42, 4);
  const foams = mkInst(new THREE.PlaneGeometry(2, 2), laceMat, 72, 5);
  const prints = mkInst(new THREE.PlaneGeometry(.11, .24), footMat, 48, 3);
  const o = new THREE.Object3D();
  const off = (inst, i) => { o.position.set(0, -99, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1e-5); o.updateMatrix(); inst.m.setMatrixAt(i, o.matrix); inst.a.array[i] = 0; };
  const put = (inst, i, px, py, pz, rx, ry, rz, sx, sy, sz, alpha) => {
    o.position.set(px, py, pz); o.rotation.set(rx, ry, rz); o.scale.set(sx, sy, sz); o.updateMatrix();
    inst.m.setMatrixAt(i, o.matrix); inst.a.array[i] = alpha;
  };

  // kaki tumpuan: kerah lace + blob bayangan + streak refleksi ke kamera + gelembung + manik betis
  const FEET = 8, footPool = [];
  const collarM = new THREE.MeshBasicMaterial({ map: lace, color: '#f0f8f2', transparent: true, opacity: .4, depthWrite: false });
  const blobM = new THREE.MeshBasicMaterial({ color: '#0c2c34', transparent: true, opacity: .22, depthWrite: false });
  const streakM = new THREE.MeshBasicMaterial({ map: lace, color: '#cfe8de', transparent: true, opacity: .16, depthWrite: false });
  const beadM = new THREE.MeshPhysicalMaterial({ color: '#e6f4f2', roughness: .05, transparent: true, opacity: .8, envMapIntensity: 1.7 });
  for (let i = 0; i < FEET; i++) {
    const collar = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), collarM.clone());
    collar.rotation.x = -Math.PI / 2; collar.renderOrder = 5; group.add(collar);
    const blob = new THREE.Mesh(new THREE.CircleGeometry(1, 20), blobM.clone());
    blob.rotation.x = -Math.PI / 2; blob.renderOrder = 2; group.add(blob);
    const streak = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), streakM.clone());
    streak.rotation.x = -Math.PI / 2; streak.renderOrder = 3; group.add(streak);
    const beads = [];
    for (let b = 0; b < 9; b++) { const bm = new THREE.Mesh(new THREE.SphereGeometry(.008 + (b % 3) * .003, 7, 5), beadM); bm.renderOrder = 6; group.add(bm); beads.push(bm); }
    footPool.push({ collar, blob, streak, beads });
  }

  const KIND = {
    wade: { drops: 46, crown: .16, rip: 1.15, foam: .42, up: .85, rad: .55 },
    deck: { drops: 20, crown: .07, rip: .5, foam: .22, up: .5, rad: .4 },
    kick: { drops: 58, crown: .13, rip: .95, foam: .4, up: 1.05, rad: .7 },
    rise: { drops: 110, crown: .34, rip: 1.7, foam: .8, up: 1.5, rad: 1.05 },
    enter: { drops: 18, crown: .06, rip: 1.0, foam: .34, up: .45, rad: .3 },
    exit: { drops: 70, crown: .17, rip: 1.35, foam: .55, up: .55, rad: .45 },
    breath: { drops: 0, crown: 0, rip: .3, foam: .2, up: .3, rad: .2 },
    thrust: { drops: 14, crown: 0, rip: .55, foam: .4, up: .8, rad: .35 },
  };

  function set(t, events = [], feet = [], opt = {}) {
    const soreK = opt.soreK || 0;
    // warna sore: lace tetap putih hangat, streak jadi emas; tidak ada mint
    dropMat.color.setRGB(lerp(.93, 1, soreK), lerp(.97, .93, soreK), lerp(.95, .82, soreK));
    laceMat.color.setRGB(lerp(.95, 1, soreK), lerp(.98, .94, soreK), lerp(.96, .84, soreK));
    ringMat.color.setRGB(lerp(.92, .98, soreK), lerp(.96, .90, soreK), lerp(.94, .78, soreK));
    crownMat.color.copy(laceMat.color);
    streakM.color.setRGB(lerp(.81, .98, soreK), lerp(.91, .76, soreK), lerp(.87, .42, soreK));

    const active = events.filter(e => { const age = t - e.t0; return age > -.3 && age < 6.5; })
      .sort((a, b) => Math.abs(t - a.t0) - Math.abs(t - b.t0)).slice(0, 16);
    let di = 0, ci = 0, ri = 0, fi = 0, bi = 0;
    for (const e of active) {
      const age = t - e.t0, K = KIND[e.kind] || KIND.wade, k = e.k ?? 1, seed = e.seed || 1;
      const vk = clamp(.45 + .55 * (e.v ?? .7), .5, 1.6);
      const [px, py, pz] = e.pos, yaw = e.yaw || 0;
      const surf0 = e.kind === 'deck' ? py : (e.surfY ?? (sea ? sea.heightAt(px, pz, e.t0) : py));
      const surfNow = e.kind === 'deck' ? py : (sea ? sea.heightAt(px, pz, t) : py);
      const surf = surf0; const surfBlend = surf0 + (surfNow - surf0) * .5;
      // fase 0: pendekatan — meniskus/bayangan sebelum kontak
      if (age < 0 && age > -.3) {
        if (fi < foams.n) put(foams, fi++, px, surf + .012, pz, -Math.PI / 2, 0, yaw, .16 * k, .13 * k, 1, .30 * sst(-.3, 0, age));
        continue;
      }
      // fase 1: mahkota lace (kerucut terbuka, gigi dari tekstur lace)
      if (age < .38 && ci < crowns.n) {
        const u = age / .38, r = (.10 + .30 * u) * K.crown / .16 * k * vk;
        const hgt = K.crown * k * Math.sin(Math.PI * Math.min(1, u * 1.15)) * (e.kind === 'rise' ? 1 : .8);
        put(crowns, ci++, px, surf + hgt / 2, pz, 0, seed * 1.7, 0, r, Math.max(.01, hgt), r * .82, .5 * Math.sin(Math.PI * Math.pow(u, .7)) * clamp(k, .4, 1));
      }
      // fase 1+3: tetes balistik (naik dari mahkota, lalu sheet sol jatuh)
      const nDrop = age < .75 ? Math.min(K.drops, drops.n - di) : 0;
      for (let q = 0; q < nDrop; q++) {
        const sd = seed * 131 + q * 7.3;
        const sheet = q >= K.drops * .72;                       // sepertiga akhir = tetesan sol
        const t0 = sheet ? .16 + hh(sd, 9) * .12 : hh(sd, 1) * .05;
        const a = age - t0; if (a < 0) { off(drops, di++); continue; }
        const ang = hh(sd, 2) * TAU, back = e.kind === 'deck' ? .75 : .25;
        const dirx = Math.cos(ang) * (1 - back) - Math.cos(yaw) * back * hh(sd, 3);
        const dirz = Math.sin(ang) * (1 - back) - Math.sin(yaw) * back * hh(sd, 3);
        const vr = (sheet ? .12 + hh(sd, 4) * .3 : (.35 + hh(sd, 4) * .75) * K.rad) * vk * k;
        const vy = (sheet ? .1 + hh(sd, 5) * .3 : (.7 + hh(sd, 5) * .9) * K.up * vk * k) * 1.25;
        const g = 9.8, y = (sheet ? py : surf + .02) + vy * a - .5 * g * a * a;
        if (y < surf - .01) { off(drops, di++); continue; }
        const r = .007 + .016 * hh(sd, 6) * hh(sd, 6);
        const stretch = 1 + hh(sd, 7) * .35;
        put(drops, di++, px + dirx * vr * a, y, pz + dirz * vr * a,
          Math.atan2(dirz, dirx), 0, Math.atan2(vy - g * a, Math.max(.15, vr)),
          r * stretch, r, r, .45 + .2 * hh(sd, 8));
      }
      // fase 4: riak 3 cincin busur putus, elips memanjang arah gerak
      for (let q = 0; q < 3; q++) {
        if (ri >= ripples.n) break;
        const a = age - q * .22; if (a < 0 || a > 1.5) { off(ripples, ri++); continue; }
        const u = a / 1.5, r = (.08 + (K.rip * k - .08) * (1 - Math.pow(1 - u, 1.6))) * vk;
        put(ripples, ri++, px, surfBlend + .014 + q * .002, pz, -Math.PI / 2, 0, -yaw + (hh(seed, q) - .5) * .3,
          r * 1.35, r, 1, .42 * (1 - u) * clamp(k, .35, 1));
      }
      // fase 5: busa sisa lace, hanyut pelan searah gerak
      for (let q = 0; q < 4; q++) {
        if (fi >= foams.n) break;
        const a = age - .12 - q * .18; if (a < 0 || a > 2.2) { off(foams, fi++); continue; }
        const u = a / 2.2, sd = seed * 57 + q * 13.1;
        const dx = Math.cos(yaw) * a * .06 + (hh(sd, 1) - .5) * .22, dz = Math.sin(yaw) * a * .06 + (hh(sd, 2) - .5) * .18;
        const sc = K.foam * k * (.45 + .8 * u) * (1 + q * .22);
        put(foams, fi++, px + dx, surfBlend + .016 + q * .0015, pz + dz, -Math.PI / 2, 0, -yaw + (hh(sd, 3) - .5) * .3 + (e.kind === 'thrust' ? (q % 2 ? .49 : -.49) : 0),
          sc * 1.3, sc, 1, .5 * Math.sin(Math.PI * Math.min(1, u * 1.12)) * clamp(k, .35, 1));
      }
      // gelembung: napas mulut/hidung, terbawa masuk, sepanjang batang thrust
      const nBub = e.kind === 'breath' ? Math.round(34 * k) : e.kind === 'enter' ? 26 : e.kind === 'thrust' ? 20 : 0;
      for (let q = 0; q < nBub && bi < bubbles.n; q++) {
        const sd = seed * 211 + q * 9.7;
        const born = e.kind === 'breath' ? q * .012 : hh(sd, 1) * .08;
        const a = age - born; if (a < 0 || a > 1.6) { off(bubbles, bi++); continue; }
        const dir = e.dir || [Math.cos(yaw), .25, Math.sin(yaw)];
        const spread = e.kind === 'breath' ? .035 : .2 * k;
        const sx = px + (hh(sd, 2) - .5) * spread + (e.kind === 'thrust' ? dir[0] * hh(sd, 3) * .8 : 0);
        const sz = pz + (hh(sd, 4) - .5) * spread + (e.kind === 'thrust' ? dir[2] * hh(sd, 3) * .8 : 0);
        const sy = (e.kind === 'breath' ? py : surf0 - .08 - hh(sd, 5) * .28) + (e.kind === 'thrust' ? dir[1] * hh(sd, 3) * .8 : 0);
        const rise = .3 + hh(sd, 6) * .25;
        const y = sy + dir[1] * .22 * a + rise * a * a * .55 + rise * a * .45;
        if (y > surfNow - .01) { // pecah jadi busa lace kecil di permukaan
          if (fi < foams.n) put(foams, fi++, sx, surfNow + .015, sz, -Math.PI / 2, 0, -yaw, .05, .04, 1, .4);
          off(bubbles, bi++); continue; }
        const r = (.003 + hh(sd, 7) * .009) * (1 + a * .3) * (e.kind === 'breath' ? 1 : 1.5);
        put(bubbles, bi++, sx + dir[0] * .2 * a + Math.sin(t * 7 + sd) * .008, y,
          sz + dir[2] * .2 * a + Math.cos(t * 6.3 + sd) * .008, 0, 0, 0, r, r * 1.12, r, .5);
      }
    }
    // jejak dek pool sendiri (tidak ikut potongan peristiwa aktif)
    for (let i = 0; i < prints.n; i++) off(prints, i);
    for (const e of events) { if (e.kind !== 'deck') continue;
      const age = t - e.t0; if (age < 0 || age >= 6) continue;
      const idx = Math.abs(Math.round(e.seed || 0)) % prints.n;
      put(prints, idx, e.pos[0], e.pos[1] + .004, e.pos[2], -Math.PI / 2, 0, -(e.yaw || 0) + Math.PI / 2,
        1, 1, 1, .42 * Math.exp(-age / 2.6)); }
    for (; di < drops.n; di++) off(drops, di);
    for (; ci < crowns.n; ci++) off(crowns, ci);
    for (; ri < ripples.n; ri++) off(ripples, ri);
    for (; fi < foams.n; fi++) off(foams, fi);
    for (; bi < bubbles.n; bi++) off(bubbles, bi);
    for (const inst of [drops, crowns, ripples, foams, prints, bubbles]) {
      inst.m.instanceMatrix.needsUpdate = true; inst.a.needsUpdate = true;
    }

    // kaki tumpuan di air / basah
    const cam = ctx.camera.position;
    for (let i = 0; i < FEET; i++) {
      const pool = footPool[i], f = feet[i];
      if (!f || !(f.wet > .02)) { pool.collar.visible = pool.blob.visible = pool.streak.visible = false; pool.beads.forEach(b => b.visible = false); continue; }
      const ank = f.ank, surf = f.surfY ?? (sea ? sea.heightAt(ank.x, ank.z, t) : 0);
      const velK = clamp(.55 + Math.hypot(f.vel?.[0] || 0, f.vel?.[1] || 0) * .8, .55, 1.5);
      const depthK = clamp(1 - Math.abs(ank.y - surf) * 2.2, .25, 1);
      const pulse = (.9 + .18 * Math.sin(t * 5.1 + i * 2.4)) * velK;
      const above = ank.y > surf + .06;
      pool.collar.visible = pool.blob.visible = pool.streak.visible = !above;
      pool.collar.position.set(ank.x, surf + .018, ank.z);
      pool.collar.rotation.z = -(f.yaw || 0);
      pool.collar.scale.set(.34 * pulse, .27 * pulse, 1);
      pool.collar.material.opacity = .42 * f.wet * depthK;
      pool.blob.position.set(ank.x, surf + .008, ank.z);
      pool.blob.scale.set(.20, .15, 1); pool.blob.material.opacity = .20 * f.wet;
      const dx = cam.x - ank.x, dz = cam.z - ank.z, dl = Math.hypot(dx, dz) || 1;
      pool.streak.position.set(ank.x + dx / dl * .34, surf + .011, ank.z + dz / dl * .34);
      pool.streak.rotation.z = Math.atan2(dz, dx) + Math.PI / 2;
      pool.streak.scale.set(.13, .72, 1);
      pool.streak.material.opacity = (.14 + .12 * soreK) * f.wet;
      pool.streak.material.color.copy(streakM.color);
      pool.beads.forEach((b, q) => {
        const u = .12 + q * .1, slide = (t * .14 + q * .37 + i * .2) % 1;
        b.visible = f.wet > .25 && ank.y > surf - .02;
        b.position.set(
          ank.x + (f.kn.x - ank.x) * u * (1 - slide * .5) + Math.sin(q * 2.7 + i) * .028,
          ank.y + (f.kn.y - ank.y) * u - slide * .05,
          ank.z + (f.kn.z - ank.z) * u * (1 - slide * .5) + Math.cos(q * 2.2 + i) * .028);
      });
    }
  }
  return { group, set };
}

// inversi s(t) monoton -> waktu saat jarak = target (bisection, deterministik)
export function timeAtDistance(sOfT, target, t0, t1) {
  let a = t0, b = t1;
  for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (sOfT(m) < target) a = m; else b = m; }
  return (a + b) / 2;
}
