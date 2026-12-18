// props/bajo_kit.js: episode props for Bajo — wooden dive goggles (hero prop), wooden spear,
// small outrigger boat, coral reef + fish, stilt village, portable scanner, spleen diagram.
// Units metres, Y up, water y=0. Materials kit/mat.js. Every builder returns a NEW group (not added).
import * as THREE from 'three';
import * as M from '../kit/mat.js';
const { G } = M, V = (x, y, z) => new THREE.Vector3(x, y, z);
const mesh = (g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => G.mesh(g, m, x, y, z, rx, ry, rz);
const rng = M.rng(4211);

// wooden dive goggles: two round wooden rims + glass + strap. Origin centre, faces +Z. Hero scale ~1.4x real.
export function goggles(s = 1) {
  const g = new THREE.Group(), wood = M.wood({ col: '#8a5a33', boards: 1 }), dark = M.matte('#3a2a1c');
  for (const sx of [-1, 1]) {
    const rim = mesh(new THREE.TorusGeometry(.085, .028, 10, 28), wood, sx * .105, 0, 0);
    const cup = mesh(new THREE.CylinderGeometry(.085, .07, .07, 24, 1, true), wood, sx * .105, 0, -.03, Math.PI / 2);
    const glass = mesh(new THREE.CircleGeometry(.078, 24), new THREE.MeshPhysicalMaterial({ color: '#bfe6f2', roughness: .05, metalness: 0, transparent: true, opacity: .45 }), sx * .105, 0, .012);
    g.add(rim, cup, glass);
  }
  g.add(mesh(G.rbox(.07, .03, .03), wood, 0, .01, 0));                       // bridge
  const strap = mesh(G.tube([[-.19, .02, -.02], [-.3, .03, -.22], [0, .05, -.34], [.3, .03, -.22], [.19, .02, -.02]], .016, 8), dark);
  g.add(strap);
  const thread = mesh(G.tube([[.19,.05,0],[.26,.14,-.06],[.22,.24,-.02]], .008, 6), M.paint('#c22e2e')); g.add(thread); // red thread: same hero prop plant->payoff
  for (const sx of [-1,1]) for (let i=0;i<3;i++) g.add(mesh(new THREE.TorusGeometry(.09,.008,6,20), M.rope(), sx*.105, 0, -.015-i*.02));
  g.scale.setScalar(s);
  return g;
}
// wooden fish spear: shaft + steel tip + rubber loop. Origin at grip, +Y along shaft.
export function spear() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(.021, .026, 2.1, 10), M.wood({ col: '#a97c4c', boards: 1 }), 0, .75, 0));
  g.add(mesh(new THREE.ConeGeometry(.028, .34, 10), M.steel(), 0, 1.97, 0));
  for (let i=0;i<4;i++) g.add(mesh(new THREE.TorusGeometry(.027,.007,6,14), M.rope(), 0, -.1+i*.55, 0, Math.PI/2));
  for (const sy of [1.78,1.9]) for (const sx of [-1,1]) { const b=mesh(new THREE.ConeGeometry(.014,.11,6), M.steel(), sx*.035, sy, 0, 0,0, sx*2.25); g.add(b); }
  g.add(mesh(new THREE.TorusGeometry(.09, .014, 8, 20), M.matte('#7a2e22'), 0, -.32, 0, Math.PI / 2.4));
  return g;
}
// a fish: flattened body + tail + eye. Origin centre, head +X.
export function fish(col = '#e8873a', s = 1) {
  const g = new THREE.Group(), body = mesh(new THREE.SphereGeometry(.16, 18, 12), M.paint(col, { rough: .35 }));
  body.scale.set(1.7, .85, .38); g.add(body);
  const tail = mesh(new THREE.ConeGeometry(.13, .22, 4), M.paint(col), -.34, 0, 0, 0, 0, Math.PI / 2); tail.scale.z = .25; g.add(tail);
  for (const fx of [-.08,.02,.1]) { const st=mesh(new THREE.TorusGeometry(.125,.018,6,18), M.paint('#f2c14e'), fx,0,0, 0,Math.PI/2); st.scale.set(1,.85,.4); g.add(st); }
  const fin=mesh(new THREE.ConeGeometry(.07,.14,4), M.paint(col), -.02,.15,0); fin.scale.z=.25; g.add(fin);
  g.add(mesh(new THREE.SphereGeometry(.025, 8, 8), M.matte('#14100e'), .17, .045, .055));
  g.add(mesh(new THREE.SphereGeometry(.025, 8, 8), M.matte('#14100e'), .17, .045, -.055));
  g.scale.setScalar(s);
  return g;
}
// small wooden boat with outrigger, mast stub, crates, coiled rope. Deck top y=.55, bow +X.
export function boat() {
  const g = new THREE.Group(), hullM = M.wood({ col: '#9a6c3e', boards: 6, worn: .15 }), trim = M.paint('#3a8a9c');
  const hull = mesh(G.lathe([[.02, 0], [.5, .06], [.62, .3], [.58, .52]], 18), hullM, 0, 0, 0);
  hull.scale.set(3.4, 1, 1); g.add(hull);
  const deck = mesh(G.rbox(3.6, .08, .95), M.wood({ col: '#c49a68', boards: 5, worn: .15 }), 0, .52, 0); g.add(deck);
  g.add(mesh(G.rbox(3.7, .09, 1.02), trim, 0, .44, 0));
  for (const sx of [-1.3, 1.3]) g.add(mesh(new THREE.CylinderGeometry(.035, .035, 2.6, 8), hullM, sx, .42, 1.15, Math.PI / 2));
  const float = mesh(new THREE.CylinderGeometry(.11, .11, 3.2, 10), hullM, 0, .08, 2.35, 0, 0, Math.PI / 2); g.add(float);
  g.add(mesh(new THREE.CylinderGeometry(.04, .05, 2.4, 8), hullM, -.9, 1.6, 0));
  g.add(mesh(G.rbox(.55, .42, .55), M.wood({ col: '#9a7448', boards: 3 }), 1.25, .78, -.1, 0, .3));
  g.add(mesh(new THREE.TorusGeometry(.24, .05, 8, 22), M.rope(), .65, .58, .25, Math.PI / 2));
  const basket = mesh(new THREE.CylinderGeometry(.3, .22, .4, 12, 1, true), M.burlap(), -1.45, .76, .1); g.add(basket);
  return g;
}
// coral reef R2: actors swim in a clear centre lane; reef is layered dressing, never a blob
// in front of the subject. Foreground = low coral at frame edges, mid = branching coral +
// anemone + kelp behind the lane, far = low rock ridge. Origin centre, seabed y=0 local.
// Returns group with .kelp[] so film.js can sway the seaweed (living detail).
export function reef() {
  const g = new THREE.Group(), cols = ['#e86a8a', '#f29b4a', '#c95f9e', '#f2d06b', '#7ac74f'];
  const kelp = [];
  // far ridge: low, wide, behind everything (z -4.5..-7)
  for (let i = 0; i < 14; i++) {
    const x = -9 + i * 1.35 + (rng() - .5) * .6, s = .55 + rng() * .75;
    const rock = mesh(new THREE.IcosahedronGeometry(s, 1), M.matte(i % 3 ? '#5d7268' : '#6e7d6a', .95), x, s * .22, -4.6 - rng() * 2.2, rng() * 3, rng() * 3);
    rock.scale.y = .5; g.add(rock);
  }
  // mid rocks: small, kept out of the centre lane (|x|<2.2 and z>-2.6 stays clear)
  for (let i = 0; i < 30; i++) {
    let x = (rng() - .5) * 15, z = -1.2 - rng() * 4.2; const s = .22 + rng() * .5;
    if (Math.abs(x) < 2.4) x += Math.sign(x || 1) * 2.4;
    const rock = mesh(new THREE.IcosahedronGeometry(s, 1), M.matte(i % 3 ? '#6b7a72' : '#7d8471', .95), x, s * .25, z, rng() * 3, rng() * 3);
    rock.scale.y = .55; g.add(rock);
  }
  // branching coral clusters at lane edges + behind, tips bright (local contrast)
  const cluster = (cx, cz, n, hMax) => {
    for (let i = 0; i < n; i++) {
      const x = cx + (rng() - .5) * .9, z = cz + (rng() - .5) * .7, h = .35 + rng() * hMax, c = cols[Math.floor(rng() * cols.length)];
      g.add(mesh(new THREE.CylinderGeometry(.025, .06, h, 6), M.paint(c, { rough: .55 }), x, h / 2 + .1, z, (rng() - .5) * .8, 0, (rng() - .5) * .8));
      g.add(mesh(new THREE.SphereGeometry(.06 + rng() * .05, 8, 8), M.paint(c), x + (rng() - .5) * .35, h + .14, z + (rng() - .5) * .3));
    }
  };
  cluster(-2.9, -1.6, 9, .8); cluster(2.9, -1.8, 9, .8); cluster(-4.4, -3, 8, 1); cluster(4.4, -3.2, 8, 1);
  cluster(-1.6, -3.6, 7, .9); cluster(1.8, -3.8, 7, .9); cluster(-6.2, -2.2, 6, .8); cluster(6.2, -2.4, 6, .8);
  // foreground coral: LOW, at extreme frame edges only (soft foreground layer, never centre)
  cluster(-3.4, 1.6, 6, .45); cluster(3.5, 1.5, 6, .45);
  // anemone dots + starfish + shells on the sand (small living detail, local contrast)
  for (let i = 0; i < 36; i++) {
    const x = (rng() - .5) * 13, z = .8 - rng() * 5.5;
    if (Math.abs(x) < 1.6 && z > -1.8) continue;
    g.add(mesh(new THREE.SphereGeometry(.05 + rng() * .05, 8, 6), M.paint(cols[i % 5], { rough: .5 }), x, .07, z));
  }
  for (let i = 0; i < 7; i++) {
    const st = mesh(new THREE.ConeGeometry(.16, .05, 5), M.paint('#e8873a', { rough: .6 }), (rng() - .5) * 11, .05, .5 - rng() * 4.5, 0, rng() * 3);
    st.scale.y = .5; g.add(st);
  }
  // kelp/seaweed blades behind the lane; film.js sways them
  for (let i = 0; i < 16; i++) {
    const x = (i % 2 ? 1 : -1) * (2.6 + rng() * 3.6), z = -2 - rng() * 2.6, h = 1.1 + rng() * 1.1;
    const blade = mesh(new THREE.ConeGeometry(.09, h, 6), M.paint(i % 3 ? '#3f8f5f' : '#57a86b', { rough: .7 }), x, h / 2, z);
    blade.scale.z = .35; blade.userData.phase = rng() * 6.28; g.add(blade); kelp.push(blade);
  }
  // sea fans far behind
  for (let i = 0; i < 8; i++) {
    const fan = mesh(new THREE.CircleGeometry(.4 + rng() * .3, 12), new THREE.MeshStandardMaterial({ color: cols[i % 5], roughness: .8, side: THREE.DoubleSide, transparent: true, opacity: .75 }),
      (rng() - .5) * 13, .65, -3.6 - rng() * 2, 0, rng() * 3);
    g.add(fan);
  }
  // R4 bottom density: foreground bottom corners + seagrass meadow + table coral fill lower frame
  cluster(-3.1, 2.3, 10, .55); cluster(3.2, 2.2, 10, .55); cluster(-1.7, 2.7, 7, .4); cluster(1.8, 2.7, 7, .4);
  for (let i = 0; i < 46; i++) { const x = (rng() - .5) * 12, z = 2.4 - rng() * 5.2, h = .3 + rng() * .55;
    if (Math.abs(x) < 1.5 && z > .4) continue;
    const blade = mesh(new THREE.ConeGeometry(.05, h, 5), M.paint(i % 3 ? '#4a9a68' : '#6ab57e', { rough: .7 }), x, h / 2, z);
    blade.scale.z = .3; blade.userData.phase = rng() * 6.28; g.add(blade); kelp.push(blade); }
  for (const [x, z, s] of [[-3.8, -.6, .85], [3.9, -.9, .95], [-5.2, -2.6, 1.1], [5.4, -2.8, 1.05]]) {
    g.add(mesh(new THREE.CylinderGeometry(.09, .16, .5, 7), M.paint('#c98a6a', { rough: .7 }), x, .25, z));
    const top = mesh(new THREE.CylinderGeometry(s, s * .82, .13, 14), M.paint('#e0a878', { rough: .65 }), x, .56, z); g.add(top); }
  for (let i = 0; i < 26; i++) { const x = (rng() - .5) * 12, z = 2.2 - rng() * 5;
    g.add(mesh(new THREE.SphereGeometry(.09 + rng() * .13, 7, 6), M.matte(i % 3 ? '#7d8a7c' : '#8f9682', .95), x, .05, z, rng() * 3, rng() * 3)); }
  const sand = mesh(new THREE.CircleGeometry(11, 28), M.sandMat(), 0, .02, -1, -Math.PI / 2); sand.scale.set(1.4, 1, 1); g.add(sand);
  g.kelp = kelp;
  return g;
}
// stilt house: posts into water, plank walls, thatch roof, porch. Floor top y=1.5 local.
export function stiltHouse(w = 3.4, col = '#2e8b9a') {
  const g = new THREE.Group(), post = M.wood({ col: '#6e4f30', boards: 1 });
  for (const px of [-w / 2 + .3, w / 2 - .3]) for (const pz of [-1.1, 1.1])
    g.add(mesh(new THREE.CylinderGeometry(.09, .11, 2.6, 8), post, px, .2, pz));
  g.add(mesh(G.rbox(w + .7, .12, 3.1), M.wood({ col: '#a97c4c', boards: 6 }), 0, 1.5, 0));            // floor/porch
  g.add(mesh(G.rbox(w, 1.9, 2.3), M.matte(col, .9), 0, 2.5, -.25)); // R4 painted pale walls, not dark bare wood
  const roof = mesh(new THREE.ConeGeometry(w * .62, .78, 4), M.matte('#87765a', .95), 0, 3.82, -.25, 0, Math.PI / 4); // R4 smaller greyer thatch, not yellow cone
  roof.scale.z = .72; g.add(roof);
  g.add(mesh(G.rbox(.62, 1.25, .06), M.matte('#5d4630'), -.6, 2.2, .93));                              // door
  g.add(mesh(G.rbox(.86, .76, .05), M.matte('#e8e0cc'), .75, 2.75, .92));                                // window frame
  g.add(mesh(G.rbox(.7, .6, .06), M.matte('#ffe9b0'), .75, 2.75, .94));                                // lit window
  g.add(mesh(G.rbox(.05, .6, .07), M.matte('#e8e0cc'), .75, 2.75, .95));
  for (let i = 0; i < 6; i++) g.add(mesh(new THREE.CylinderGeometry(.025, .025, .62, 6), post, -w / 2 + .25 + i * (w - .5) / 5, 1.86, 1.42)); // porch rail
  g.add(mesh(G.rbox(w - .3, .05, .05), post, 0, 2.16, 1.42));
  for (let i = 0; i < 5; i++) g.add(mesh(G.rbox(.8, .07, .3), post, w / 2 + .55, 1.32 - i * .3, .9)); // ladder steps
  return g;
}
// portable ultrasound scanner: box + screen showing a spleen blob + probe on a cord. Screen faces +Z.
export function scanner() {
  const g = new THREE.Group();
  g.add(mesh(G.rbox(.34, .27, .09), M.paint('#e8e4da'), 0, 0, 0));
  const scr = mesh(new THREE.PlaneGeometry(.28, .2), new THREE.MeshBasicMaterial({ color: '#1d5a74' }), 0, .02, .085); g.add(scr);
  const blob = mesh(new THREE.SphereGeometry(.06, 14, 10), new THREE.MeshBasicMaterial({ color: '#ff5a76' }), -.05, .0, .095);
  blob.scale.set(1.5, .85, .3); g.add(blob);
  g.add(mesh(G.tube([[.3, -.1, 0], [.55, -.35, .1], [.42, -.62, .18]], .018, 6), M.matte('#2a2a30')));
  g.add(mesh(G.rbox(.16, .07, .1), M.paint('#c8c2b4'), .42, -.66, .18, 0, 0, .5));                    // probe
  return g;
}

// separate ultrasound probe: origin at grip, head +Y; cord back to scanner drawn by film via tube update is static here
export function probe() {
  const g = new THREE.Group();
  g.add(mesh(G.rbox(.055,.16,.045), M.paint('#d8d2c4'), 0,0,0));
  g.add(mesh(G.rbox(.075,.035,.055), M.matte('#2a2a30'), 0,.095,0));
  g.add(mesh(new THREE.TorusGeometry(.02,.006,6,14), M.paint('#1f7a8c'), 0,-.05,0, Math.PI/2));
  return g;
}
// translucent torso ghost for in-world x-ray (puppets write alpha 0, so the ghost carries the shell)
export function torsoGhost() {
  // R4: no sphere shell (read as astronaut suit). Anatomy only: rib arcs, sternum, spine,
  // clavicles, pelvis arc + faint lung/heart silhouettes so the red spleen reads inside a body.
  const g = new THREE.Group();
  const bone = new THREE.MeshBasicMaterial({ color: '#d8f2ff', transparent: true, opacity: .12, depthWrite: false });
  const organ = new THREE.MeshBasicMaterial({ color: '#9fd8ee', transparent: true, opacity: .09, depthWrite: false });
  for (let i = 0; i < 4; i++) { const r = mesh(new THREE.TorusGeometry(.3 - i * .022, .0075, 6, 28, Math.PI * 1.25), bone, 0, .3 - i * .17, .02, 0, 0, Math.PI * .87);
    r.scale.set(1, .82, 1); g.add(r); }
  g.add(mesh(new THREE.CylinderGeometry(.018, .018, .58, 6), bone, 0, .08, .24));                    // sternum
  g.add(mesh(new THREE.CylinderGeometry(.028, .028, .8, 6), bone, 0, .02, -.18));                    // spine
  for (const sx of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(.014, .014, .34, 6), bone, sx * .17, .42, .16, 0, 0, sx * 1.25); g.add(c); } // clavicles
  const pelvis = mesh(new THREE.TorusGeometry(.24, .016, 6, 24, Math.PI), bone, 0, -.42, .02, 0, 0, Math.PI); pelvis.scale.set(1.15, .7, 1); g.add(pelvis);
  for (const sx of [-1, 1]) { const lung = mesh(new THREE.SphereGeometry(.17, 14, 10), organ, sx * .16, .16, .05); lung.scale.set(.75, 1.35, .6); g.add(lung); } // lungs
  const heart = mesh(new THREE.SphereGeometry(.09, 12, 10), new THREE.MeshBasicMaterial({ color: '#ff9aa8', transparent: true, opacity: .28, depthWrite: false }), -.05, .12, .14);
  heart.scale.set(.9, 1.15, .7); g.add(heart);
  const liver = mesh(new THREE.SphereGeometry(.16, 14, 10), organ, .13, -.14, .1); liver.scale.set(1.25, .55, .6); g.add(liver);
  return g;
}
// god-ray shafts at reef scale (additive cones), film animates opacity/rotation
export function rays(n=7) {
  const g=new THREE.Group(); const mat=new THREE.MeshBasicMaterial({color:'#cfeeff',transparent:true,opacity:.10,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  for(let i=0;i<n;i++){ const c=mesh(new THREE.ConeGeometry(.55+ (i%3)*.3, 6.5, 12, 1, true), mat, -4.5+i*1.5, 1.4, -2.6-(i%3)*.8, 0,0,.28); g.add(c); }
  g.userData.mat=mat; return g;
}
// laundry line with cloth pieces (film sways via rotation.z on children userData)
export function laundry(cols=['#c96f5a','#7a9bb5','#d8c9a3','#8aa87a']) {
  const g=new THREE.Group();
  g.add(mesh(G.tube([[-1.4,0,0],[0,-.14,0],[1.4,0,0]],.012,6), M.rope()));
  cols.forEach((c,i)=>{ const cl=mesh(G.rbox(.5,.62,.03), M.matte(c,.9), -1.05+i*.7,-.42,0); cl.userData.phase=i*1.7; g.add(cl); });
  return g;
}
// hand lantern with warm glow core
export function lantern() {
  const g=new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(.09,.11,.05,10), M.iron(), 0,-.14,0));
  g.add(mesh(new THREE.CylinderGeometry(.075,.075,.2,10,1,true), new THREE.MeshPhysicalMaterial({color:'#ffd9a0',transparent:true,opacity:.55,roughness:.2}), 0,0,0));
  g.add(mesh(new THREE.SphereGeometry(.045,10,8), M.lampGlow(.8), 0,0,0));
  g.add(mesh(new THREE.ConeGeometry(.11,.09,10), M.iron(), 0,.15,0));
  g.add(mesh(new THREE.TorusGeometry(.07,.01,6,16), M.iron(), 0,.24,0));
  return g;
}
// HUD label in-world (SZ asli: HILL/GRIP/1 TON chips) — canvas sprite, dark chip white text
export function hudLabel(txt) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 96;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(10,18,28,.82)'; g.beginPath(); g.roundRect(6, 10, 244, 76, 18); g.fill();
  g.strokeStyle = '#7fe8ff'; g.lineWidth = 4; g.stroke();
  g.fillStyle = '#fff'; g.font = '700 44px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(txt, 128, 50);
  const tex = new THREE.CanvasTexture(c);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  sp.scale.set(.85, .32, 1); sp.renderOrder = 30;
  return sp;
}
