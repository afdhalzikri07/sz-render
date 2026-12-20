// props/fish_bajo.js — ikan bernama reef Banggai beat 3-7 (loop1/bawah_air.md).
// Fusilier Caesio teres, chromis Chromis viridis, badut Amphiprion ocellaris,
// kardinal Banggai Pterapogon kauderni, kakatua Scarus, kambing Parupeneus.
// Kerapu hero = mesh kerapuSunu yang sama dengan beat 17 (di film.js).
// Lintasan murni fungsi t, heading turunan lintasan, kibas ekor berfase.
import * as THREE from 'three';

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const seg = (t, a, b) => clamp((t - a) / (b - a));
let _sd = 77123;
const rnd = () => (_sd = (_sd * 1103515245 + 12345) % 2147483648) / 2147483648;

const GEO = {
  body: new THREE.SphereGeometry(.5, 18, 13),
  tail: new THREE.ConeGeometry(.5, 1, 10),
  fin: new THREE.ConeGeometry(.5, 1, 8),
  eye: new THREE.SphereGeometry(.055, 10, 8),
};
const mat = (c, r = .62) => new THREE.MeshStandardMaterial({ color: c, roughness: r, envMapIntensity: .7 });
const EYE = mat('#16141c', .3), WHITE = mat('#f2eee2', .7);

// satu ikan kecil: badan pipih +X kepala, ekor berporos, sirip punggung+dada, mata
function fish(spec) {
  const { len, hgt, col, colB, tailCol, stripe, bands, longFin, bandCol } = spec;
  const g = new THREE.Group();
  const body = new THREE.Mesh(GEO.body, mat(col));
  body.scale.set(len, hgt, hgt * .42); body.castShadow = false; g.add(body);
  if (colB) { const belly = new THREE.Mesh(GEO.body, mat(colB));
    belly.scale.set(len * .92, hgt * .72, hgt * .4); belly.position.y = -hgt * .3; g.add(belly); }
  if (stripe) { const st = new THREE.Mesh(GEO.body, mat(stripe));
    st.scale.set(len * .96, hgt * .3, hgt * .44); st.position.y = hgt * .18; g.add(st); }
  if (bands) for (const bx of bands) { const b = new THREE.Mesh(new THREE.TorusGeometry(hgt * .52, hgt * .13, 8, 18), bandCol ? mat(bandCol) : WHITE);
    b.position.x = bx * len; b.scale.set(1, 1, .45); b.rotation.y = Math.PI / 2; g.add(b); }
  const tailP = new THREE.Group(); tailP.position.x = -len * .48; g.add(tailP);
  for (const ts of [-1, 1]) { const tail = new THREE.Mesh(GEO.tail, mat(tailCol || col));
    tail.scale.set(len * .40, hgt * .78, .030); tail.rotation.z = Math.PI / 2 + ts * .49;
    tail.position.set(-len * .20, ts * hgt * .30, 0); tailP.add(tail); }
  const ped = new THREE.Mesh(GEO.body, mat(col)); ped.scale.set(len * .22, hgt * .42, hgt * .30);
  ped.position.x = -len * .46; g.add(ped);
  const dorsal = new THREE.Mesh(GEO.fin, mat(tailCol || col));
  dorsal.scale.set(len * (longFin ? .75 : .5), hgt * (longFin ? 1.5 : .62), .03);
  dorsal.position.set(-len * .05, hgt * (longFin ? .85 : .52), 0);
  dorsal.rotation.z = longFin ? -.5 : -.25; g.add(dorsal);
  const pecs = [];
  for (const sg of [-1, 1]) { const p = new THREE.Mesh(GEO.fin, mat(tailCol || col));
    p.scale.set(len * (longFin ? .55 : .3), hgt * (longFin ? 1.25 : .5), .025);
    p.position.set(len * .14, -hgt * .18, sg * hgt * .24);
    p.rotation.set(sg * .9, 0, longFin ? 2.5 : 2.2); g.add(p); pecs.push(p); }
  for (const sg of [-1, 1]) { const e = new THREE.Mesh(GEO.eye, EYE);
    e.position.set(len * .36, hgt * .16, sg * hgt * .3); e.scale.setScalar(hgt * 1.5); g.add(e); }
  g.userData = { tailP, pecs, len };
  return g;
}

export function buildFish(ctx) {
  _sd = 77123;
  const g = new THREE.Group(); g.name = 'fish_bajo'; g.visible = false; ctx.scene.add(g);
  const swimmers = [];   // {obj, path(t)->[x,y,z], phase, wig}
  const add = (obj, path, wig = 8) => { g.add(obj); swimmers.push({ obj, path, ph: rnd() * 6.28, wig }); return obj; };

  // fusilier: kawanan background melintas + 3 foreground kecil beat 4
  for (let i = 0; i < 20; i++) {
    const f = fish({ len: .3 * (.85 + rnd() * .3), hgt: .085, col: '#5f96c4', colB: '#e8eef2', tailCol: '#f0b41e', stripe: '#2e5e9e' });
    const ox = (rnd() - .5) * 2.6, oy = (rnd() - .5) * .75, oz = (rnd() - .5) * .9, sp = .16 + rnd() * .05;
    add(f, t => { const u = ((t * sp + i * .037) % 1.3) - .15;
      return [-8.5 + u * 17 + ox, -1.12 + oy + Math.sin(t * 1.3 + i) * .07, .45 + oz]; });
  }
  for (let i = 0; i < 3; i++) {
    const f = fish({ len: .26, hgt: .075, col: '#5f96c4', colB: '#e8eef2', tailCol: '#f0b41e', stripe: '#2e5e9e' });
    add(f, t => { const u = seg(t, 11.9 + i * .35, 14.6 + i * .35);
      return [3.6 - u * 7.6, -1.05 - i * .24 + Math.sin(t * 2 + i * 2) * .05, 4.55 - i * .18]; });
  }
  // chromis di atas staghorn kiri
  for (let i = 0; i < 11; i++) {
    const f = fish({ len: .13, hgt: .055, col: '#1e9e8c', colB: '#b8e8d8', tailCol: '#2ec4a8' });
    const a0 = rnd() * 6.28, r = .35 + rnd() * .55, y0 = -1.78 + rnd() * .5;
    add(f, t => { const dart = Math.floor(t * .8 + i) + ss(((t * .8 + i) % 1) * 2.2); // dart-pause
      const a = a0 + dart * .55;
      return [-2.55 + Math.cos(a) * r, y0 + Math.sin(t * 1.8 + i * 1.7) * .08, 1.2 + Math.sin(a) * r * .55]; }, 10);
  }
  // badut di anemon
  for (let i = 0; i < 2; i++) {
    const f = fish({ len: .20, hgt: .085, col: '#d97436', tailCol: '#f07018', bands: [.3, -.02, -.34] });
    add(f, t => [2.42 + Math.sin(t * 1.1 + i * 3.1) * .3, -2.68 + Math.sin(t * 2.3 + i) * .09,
      1.5 + Math.cos(t * .9 + i * 3.1) * .2], 9);
  }
  // kardinal Banggai melayang di atas bulu babi kanan (penanda tempat)
  for (let i = 0; i < 5; i++) {
    const f = fish({ len: .19, hgt: .09, col: '#d8d4c8', tailCol: '#c8c4b8', bands: [.22, -.16], longFin: true, bandCol: '#2a2733' });
    const bx = 2.62 + (i % 3) * .28, by = -2.38 - Math.floor(i / 3) * .20, bz = 2.05 + (i % 2) * .26;
    add(f, t => [bx + Math.sin(t * .5 + i * 1.9) * .09, by + Math.sin(t * .8 + i * 2.4) * .045, bz], 5);
  }
  // kakatua besar menggerus karang background kiri + sedimen
  const parrot = fish({ len: .62, hgt: .21, col: '#2e9e7c', colB: '#7ad4b0', tailCol: '#1e8c6c', stripe: '#f0a03c' });
  add(parrot, t => [-3.05 + Math.sin(t * .22) * .7, -2.48 + Math.sin(t * .9) * .06, .55], 4.5);
  const sediment = new THREE.Mesh(new THREE.SphereGeometry(.16, 12, 9),
    new THREE.MeshBasicMaterial({ color: '#d8d2ba', transparent: true, opacity: .3, depthWrite: false }));
  sediment.renderOrder = 4; g.add(sediment);
  // kambing menyapu pasir sungut dagu
  for (let i = 0; i < 2; i++) {
    const f = fish({ len: .3, hgt: .095, col: '#c49a4e', colB: '#f2e4c2', tailCol: '#a87c34', stripe: '#6e4c1e' });
    for (const sg of [-1, 1]) { const barbel = new THREE.Mesh(new THREE.CylinderGeometry(.006, .003, .14, 5), WHITE);
      barbel.position.set(.14, -.07, sg * .025); barbel.rotation.z = .7; f.add(barbel); }
    add(f, t => { const u = .5 + .5 * Math.sin(t * .3 + i * 2.6);
      return [-1.9 + u * 1.3 + i * 3.2, -2.96 + Math.sin(t * 1.6 + i) * .03, 2.55 + i * .45]; }, 6);
  }

  const _p = new THREE.Vector3(), _q = new THREE.Vector3();
  function update(t) {
    for (const s of swimmers) {
      const a = s.path(t), b = s.path(t + .06);
      s.obj.position.set(a[0], a[1], a[2]);
      const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
      if (Math.abs(dx) + Math.abs(dz) > 1e-5) s.obj.rotation.y = -Math.atan2(dz, dx);
      s.obj.rotation.z = clamp(dy * 6, -.35, .35);
      const wig = Math.sin(t * s.wig + s.ph);
      s.obj.userData.tailP.rotation.y = wig * .5;
      s.obj.rotation.y += Math.sin(t * s.wig + s.ph - .7) * .07;
      for (let i = 0; i < 2; i++) s.obj.userData.pecs[i].rotation.x =
        (i ? 1 : -1) * (.9 + Math.sin(t * s.wig * .8 + s.ph) * .45);
    }
    const pp = parrot.position;
    sediment.position.set(pp.x + .3, pp.y - .16, pp.z);
    sediment.scale.setScalar(1 + .35 * (0.5 + 0.5 * Math.sin(t * .9)));
    sediment.material.opacity = .16 + .14 * (0.5 + 0.5 * Math.sin(t * .9 + 1));
  }
  return { group: g, update };
}
