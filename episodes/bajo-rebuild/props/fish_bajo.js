// props/fish_bajo.js — ikan bernama reef Banggai beat 3-7 (loop1/bawah_air.md).
// Fusilier Caesio teres, chromis Chromis viridis, badut Amphiprion ocellaris,
// kardinal Banggai Pterapogon kauderni, kakatua Scarus, kambing Parupeneus.
// Kerapu hero = mesh kerapuSunu yang sama dengan beat 17 (di film.js).
// Lintasan murni fungsi t, heading turunan lintasan, kibas ekor berfase.
import * as THREE from 'three';

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const seg = (t, a, b) => clamp((t - a) / (b - a));
const env = (t, a, b, c, d) => ss(seg(t, a, b)) * (1 - ss(seg(t, c, d))); // loop44 envelope reda windup
let _sd = 77123;
const rnd = () => (_sd = (_sd * 1103515245 + 12345) % 2147483648) / 2147483648;

const GEO = {
  body: new THREE.SphereGeometry(.5, 18, 13),
  tailFork: (() => { const s = new THREE.Shape();
    s.moveTo(0, .16); s.lineTo(-.30, .72); s.lineTo(-.37, .74); s.lineTo(-.21, 0);
    s.lineTo(-.37, -.74); s.lineTo(-.30, -.72); s.lineTo(0, -.16); s.closePath();
    return new THREE.ShapeGeometry(s); })(),
  tailFan: (() => { const s = new THREE.Shape();
    s.moveTo(0, .18); s.quadraticCurveTo(-.34, .62, -.36, .30);
    s.quadraticCurveTo(-.38, 0, -.36, -.30); s.quadraticCurveTo(-.34, -.62, 0, -.18); s.closePath();
    return new THREE.ShapeGeometry(s); })(),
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
  const tailP = new THREE.Group(); tailP.position.x = -len * .38; g.add(tailP);
  const tailM = new THREE.MeshStandardMaterial({ color: tailCol || col, roughness: .8, side: THREE.DoubleSide });
  const tail = new THREE.Mesh(spec.fan ? GEO.tailFan : GEO.tailFork, tailM);
  tail.scale.set(len, hgt, 1); tailP.add(tail); // fork/fan pipih pangkal overlap
  const ped = new THREE.Mesh(GEO.body, mat(col)); ped.scale.set(len * .22, hgt * .42, hgt * .30);
  ped.position.x = -len * .46; g.add(ped);
  const finM = new THREE.MeshStandardMaterial({ color: new THREE.Color(col).multiplyScalar(.62), roughness: .8, side: THREE.DoubleSide });
  const dorsal = new THREE.Mesh(GEO.tailFan, finM);
  dorsal.scale.set(len * (longFin ? .8 : .45), hgt * (longFin ? 1.0 : .55), 1); // loop24 kardinal sirip dorsal <=1,0x
  dorsal.position.set(-len * .05, hgt * (longFin ? .62 : .52), 0);
  dorsal.rotation.z = longFin ? -.5 : -.25; g.add(dorsal);
  const pecs = [];
  for (const sg of [-1, 1]) { const p = new THREE.Mesh(GEO.tailFan, finM);
    p.scale.set(len * (longFin ? .6 : .34), hgt * (longFin ? .9 : .42), 1); // loop24 kardinal sirip dada <=0,9x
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
    const f = fish({ len: .3 * (.85 + rnd() * .3), hgt: .085, col: '#6d96b4', colB: '#e8eef2', tailCol: '#c9a85e', stripe: '#4a6e8e' });
    const ox = (rnd() - .5) * 2.6, oy = (rnd() - .5) * .75, oz = (rnd() - .5) * .9, sp = .16 + rnd() * .05;
    add(f, t => { const u = ((t * sp + i * .037) % 1.3) - .15;
      return [-8.5 + u * 17 + ox, -1.12 + oy + Math.sin(t * 1.3 + i) * .07, .45 + oz]; });
  }
  for (let i = 0; i < 3; i++) {
    const f = fish({ len: .26, hgt: .075, col: '#6d96b4', colB: '#e8eef2', tailCol: '#c9a85e', stripe: '#4a6e8e' });
    add(f, t => { const u = seg(t, 11.9 + i * .35, 14.6 + i * .35);
      return [3.6 - u * 7.6, -1.05 - i * .24 + Math.sin(t * 2 + i * 2) * .05, 4.55 - i * .18]; });
  }
  // chromis di atas staghorn kiri
  for (let i = 0; i < 7; i++) { // loop26 chromis declutter objek
    const f = fish({ len: .16 * (.82 + rnd() * .42), hgt: .072 * (.85 + rnd() * .35), col: i % 2 ? '#4a9a94' : '#5aa894', colB: '#c8e8de', tailCol: '#4a7e7a' }); // loop30 chromis varian
    const a0 = rnd() * 6.28, r = .35 + rnd() * .55, y0 = -1.78 + rnd() * .5;
    add(f, t => { const dart = Math.floor(t * .8 + i) + ss(((t * .8 + i) % 1) * 2.2); // dart-pause
      const a = a0 + dart * .55;
      return [-2.55 + Math.cos(a) * r, y0 + Math.sin(t * 1.8 + i * 1.7) * .08, 1.2 + Math.sin(a) * r * .55]; }, 10);
  }
  // badut di anemon
  for (let i = 0; i < 2; i++) {
    const f = fish({ len: .46 * (1 + i * .12), hgt: .14 * (1 + i * .1), col: i ? '#b96f38' : '#c47a3e', tailCol: '#b85c2e', bands: [.3, -.02, -.34], bandCol: '#d3c3a4', fan: true }); // loop47 badut cincin krem bukan putih caption
    add(f, t => { return [1.60 + Math.sin(t * 1.1 + 1.4 + i * 3.1) * .12, -2.35 + Math.sin(t * 2.3 + i) * .06,
      1.97 + Math.cos(t * .9 + 1.4 + i * 3.1) * .10]; }, 9); // loop46 badut segaris anemon orbit reda
  }
  // kardinal Banggai melayang di atas bulu babi kanan (penanda tempat)
  for (let i = 0; i < 5; i++) { // loop11 kardinal spec reef P2: 5 ekor, lane tengah, bukan foreground kepotong
    const f = fish({ len: Math.min(.29, Math.max(.19, .24 * (.84 + rnd() * .36) * [.80, .96, 1.18, .88, 1.08][i])), hgt: .12 * (.86 + rnd() * .3) * [1.22, .86, 1.02, 1.28, .90][i], col: ['#a89a80', '#948a6e', '#aa9c7e', '#9d9076', '#a3987a'][i], tailCol: ['#8f8878', '#7e7768', '#877f6e', '#756e5e', '#8a8272'][i], bands: [[.25, -.13], [.20, -.18], [.22, -.16], [.18, -.20], [.24, -.14]][i], longFin: true, bandCol: '#2c2834' }); // loop49 kardinal variasi krem bukan cap identik caption dijaga
    const off13 = [[-.18, .10, .05], [.06, .16, -.06], [.34, .08, .10], [-.04, -.06, .16], [.22, -.08, -.02]][i]; const bx = .12 + off13[0], by = -1.70 + off13[1], bz = 1.92 + off13[2]; // loop47 kardinal naik lagi keluar pita caption t18,60
    add(f, t => [bx + Math.sin(t * .5 + i * 1.9) * [.05, .08, .06, .085, .055][i], by + Math.sin(t * .8 + i * 2.4) * [.035, .05, .04, .055, .038][i], bz], 6.5); // loop46 kardinal sway reda hold aman
  }
  // kakatua besar menggerus karang background kiri + sedimen
  const parrot = fish({ len: .62, hgt: .21, col: '#4a8e7c', colB: '#8ab8a4', tailCol: '#3e7a68', stripe: '#c49a5e' });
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
    const calm7 = 1 - .85 * Math.min(1, Math.max(0, (t - 20.30) / .25)) * Math.min(1, Math.max(0, (21.05 - t) / .25));
    for (const s of swimmers) {
      const a = s.path(t), b = s.path(t + .06);
      s.obj.position.set(a[0], a[1], a[2]);
      const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
      if (Math.abs(dx) + Math.abs(dz) > 1e-5) s.obj.rotation.y = -Math.atan2(dz, dx);
      s.obj.rotation.z = clamp(dy * 6, -.35, .35);
      const wig = Math.sin(t * s.wig + s.ph);
      s.obj.userData.tailP.rotation.y = wig * .42 * calm7;
      s.obj.rotation.y += Math.sin(t * s.wig + s.ph - .7) * .07 * calm7;
      for (let i = 0; i < 2; i++) s.obj.userData.pecs[i].rotation.x =
        (i ? 1 : -1) * (.9 + Math.sin(t * s.wig * .8 + s.ph) * .45 * calm7);
    }
    const pp = parrot.position;
    sediment.position.set(pp.x + .3, pp.y - .16, pp.z);
    sediment.scale.setScalar(1 + .35 * (0.5 + 0.5 * Math.sin(t * .9)));
    sediment.material.opacity = .16 + .14 * (0.5 + 0.5 * Math.sin(t * .9 + 1));
  }
  return { group: g, update };
}
