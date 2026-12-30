// uji.js — still uji gelombang 2 (dipanggil ?m=uji, caption mati kecuali cap=1):
// t=0 xray torso skala twist (dua torso, limpa Ø0,34 vs Ø0,23, chip),
// t=1 prop makro kacamata dua cup kayu, t=2 cast turnaround.
// Bukan bagian film; bukti gerbang sebelum/selama bangun kampung.
import * as THREE from 'three';
import { place } from './core/cam.js';
import * as R6 from './cast/figure.js';
import { exOf } from './cast/costumes.js';
import { AYAH, ANAK, PENELITI, WARGA, TETANGGA } from './cast/costumes_bajo.js';
import { buildVillage } from './sets/village.js';
import * as SEA from './sets/sea.js';
import { kacamata, peti, chipRasio } from './props/bajo_props.js';

export async function build(ctx) {
  ctx.setRange(.1, 4000);
  const W = await SEA.world(ctx, 'sea_day', { center: [0, -6], half: 17, sunDist: 90,
    shallow: { box: [-12, -17, 12, 3], fall: 34, shore: null } });
  ctx.scene.add(new THREE.HemisphereLight(0xcfe4f2, 0x8a7a5e, .45));
  const sea = W.sea, village = buildVillage(ctx), DECK = 1.35;
  const actor = def => { const p = R6.make(ctx, def); return { p, def }; };
  const warga = actor(WARGA), tetangga = actor(TETANGGA), ayah = actor(AYAH),
        anak = actor(ANAK), peneliti = actor(PENELITI);
  const chipDarat = chipRasio(ctx, 'DARAT', '1,0×', '#9a5a52', false);
  chipDarat.position.set(-.66, 3.42, -3.45); chipDarat.material.opacity = 1; ctx.scene.add(chipDarat);
  const chipBajo = chipRasio(ctx, 'BAJO', '1,5×', '#c23b2e', true);
  chipBajo.position.set(.66, 3.42, -3.45); chipBajo.material.opacity = 1; ctx.scene.add(chipBajo);
  // kacamata makro di atas peti foreground
  const crate = peti(ctx, .6); crate.position.set(0, DECK + .04, -2.6); ctx.scene.add(crate);
  const glasses = kacamata(ctx); glasses.group.position.set(0, DECK + .62, -2.6);
  glasses.group.rotation.set(-.32, .28, .06); ctx.scene.add(glasses.group);
  // xray uji: konstruksi sama kelas film.js (torso lathe + limpa kacang pipih hilum)
  const spleenGeo = (() => { const g = new THREE.SphereGeometry(.5, 48, 32), pos = g.attributes.position;
    const sst = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
    for (let i = 0; i < pos.count; i++) { let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const taper = 1 - .26 * sst(.05, .5, x) - .08 * sst(.05, .5, -x);
      y *= .60 * taper; z *= .32 * taper;
      y += .095 * (1 - Math.pow(2 * x, 2)) * (.5 - y / .6);
      const gH = Math.exp(-Math.pow((x - .04) / .20, 2)) * Math.min(1, Math.max(0, (-y - .02) / .16));
      y += .15 * gH; z *= 1 - .45 * gH; pos.setXYZ(i, x, y, z); }
    g.computeVertexNormals(); return g; })();
  const xray = () => {
    const group = new THREE.Group(); ctx.scene.add(group);
    const prof = [[.155, -.20], [.175, -.10], [.175, .04], [.165, .15], [.135, .21], [.085, .24]]
      .map(([r, y]) => new THREE.Vector2(r, y));
    const torso = new THREE.Mesh(new THREE.LatheGeometry(prof, 36),
      new THREE.MeshStandardMaterial({ color: '#122a3a', transparent: true, opacity: .88, roughness: .6 }));
    torso.scale.set(1, 1, .45); torso.position.set(0, 0, 0); torso.renderOrder = 23; group.add(torso);
    const organ = (sx, sy, sz, x, y, z, col, op, rz) => { const m = new THREE.Mesh(spleenGeo,
      new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: op, roughness: .7 }));
      m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.rotation.z = rz; m.renderOrder = 24; group.add(m); };
    organ(.24, .24, .09, .088, .145, .045, '#6e93a4', .94, -1.25);
    organ(.24, .24, .09, -.088, .145, .045, '#6e93a4', .94, 1.25);
    organ(.135, .17, .09, .028, .105, .085, '#b85a52', .97, 2.6);
    organ(.20, .15, .08, -.078, -.06, .05, '#965e46', .92, -.18);
    for (const yy of [.20, .135, .07]) for (const sg of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(sg * .16, yy, .05),
        new THREE.Vector3(sg * .165, yy - .015, .085), new THREE.Vector3(sg * .12, yy - .028, .11),
        new THREE.Vector3(sg * .06, yy - .035, .12)]);
      const rib = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, .006, 7),
        new THREE.MeshStandardMaterial({ color: '#e6d9bd', transparent: true, opacity: .62, roughness: .7 }));
      rib.renderOrder = 25; group.add(rib); }
    const spleen = new THREE.Mesh(spleenGeo, new THREE.MeshStandardMaterial({ color: '#7e1a28', roughness: .42 }));
    spleen.position.set(.045, -.04, .105); spleen.rotation.z = -.62; spleen.renderOrder = 25; group.add(spleen);
    const veinCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(.01, -.13, .09),
      new THREE.Vector3(-.01, -.05, .1), new THREE.Vector3(.005, .02, .1), new THREE.Vector3(.03, .075, .09)]);
    const vein = new THREE.Mesh(new THREE.TubeGeometry(veinCurve, 24, .0095, 7),
      new THREE.MeshStandardMaterial({ color: '#e07856', transparent: true, opacity: .95 }));
    vein.renderOrder = 26; group.add(vein);
    const ruler = new THREE.Group(); ruler.position.set(.045, -.27, .1); group.add(ruler);
    const rm = new THREE.MeshBasicMaterial({ color: '#f2d8a0', transparent: true, opacity: .9 });
    const rbar = new THREE.Mesh(new THREE.BoxGeometry(1, .012, .012), rm); ruler.add(rbar);
    const rticks = [-.5, .5].map(dx => { const tk = new THREE.Mesh(new THREE.BoxGeometry(.012, .045, .012), rm);
      tk.position.x = dx; ruler.add(tk); return tk; });
    return { group, spleen, rbar, rticks };
  };
  const xrW = xray(), xrT = xray();
  const placeXr = (xr, act, dia) => { const J = act.p.J; if (!J) return;
    const center = J.Mid.clone().lerp(J.N, .08);
    xr.group.position.copy(center);
    xr.group.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(J.Lc, J.Tup, J.Fc));
    xr.spleen.scale.setScalar(dia);
    xr.rbar.scale.x = dia * 1.16;
    xr.rticks[0].position.x = -dia * .58; xr.rticks[1].position.x = dia * .58; };
  const hideXr = xr => xr.group.visible = false;
  const showXr = xr => xr.group.visible = true;
  const cast = [ayah, anak, peneliti, warga, tetangga];
  const CAMS = { 0: [0, 2.5, -.62, 0, 2.28, -3.55, 55], 1: [.35, 2.45, -1.15, 0, 2.12, -2.62, 44],
                 2: [0, 2.3, 6.2, 0, 2.05, -3.55, 48],
                 3: [0.75, 5.5, 22, 0.75, 2.4, -10.5, 48], 4: [0.75, 6.5, 20, 0.75, 2.2, -10.5, 50],
                 5: [-6, 5.5, 19, 0.5, 2.4, -10.5, 50], 6: [6, 5.5, 19, -0.5, 2.4, -10.5, 50],
                 7: [0.75, 4.8, 24, 0.75, 2.6, -10.5, 44], 8: [0.75, 8.5, 21, 0.75, 1.9, -10.5, 48],
                 9: [-3.15, 6.5, -4.5, -3.15, 2.6, -13, 50], // loop41 gate0 sheet6 kamera A-F fasad9 shot3-8
                 10: [.85, 6.5, -4.5, .85, 2.6, -13, 50], 11: [4.55, 6.5, -4.5, 4.55, 2.6, -13, 50],
                 12: [7.85, 6.5, -4.5, 7.85, 2.6, -13, 50], 13: [0.75, 3.4, 10.0, 0.75, 3.0, -10.5, 58], 14: [0.75, 3.6, 11.0, 0.75, 3.0, -10.5, 56], 15: [-3.0, 3.4, 10.5, 0.5, 3.0, -10.5, 58] }; // loop46 gate0 dekat langit air turun countable naik
  return { dur: 16, // loop42 gate0 dur uji GHI cuts: [{ t: 1, why: 'uji xray -> uji kacamata' }, { t: 2, why: 'uji kacamata -> turnaround' }, { t: 3, why: 'turnaround -> debug wide kampung' }],
    update(ts, tc) {
      const shot = Math.min(15, Math.floor(ts)); // loop42 gate0 shot GHI
      place(ctx, CAMS[shot]);
      const P = ctx.post.P; P.sat = 1.02; P.contrast = .70; P.expo = .97; P.bloom = .18; P.vig = .14;
      sea.set({ state: 'day', t: ts }); village.update(ts);
      const idle = (act, x, yaw, expr, z = -3.55) => { const S = R6.stand(act.p.G, new THREE.Vector3(x, DECK, z), yaw, ts, { seed: 3 });
        act.p.draw({ ...S, E: R6.expr(exOf(act.def, expr, R6.EX)) }, { t: ts }); };
      if (shot === 0) { // twist: dua torso berdampingan, chip, limpa besar vs kecil
        chipDarat.visible = chipBajo.visible = true; glasses.group.visible = crate.visible = false;
        idle(tetangga, -.55, 1.42, 'surprise'); idle(warga, .55, 1.32, 'surprise');
        idle(peneliti, -1.02, 1.15, 'grin', -3.95); idle(anak, -1.70, .85, 'laugh', -2.9);
        ayah.p.draw({ pos: new THREE.Vector3(-9, -9, -9), yaw: 0 }, { t: ts });
        showXr(xrW); showXr(xrT); placeXr(xrW, warga, .34); placeXr(xrT, tetangga, .23);
      } else if (shot === 1) { // makro kacamata
        chipDarat.visible = chipBajo.visible = false; glasses.group.visible = crate.visible = true;
        hideXr(xrW); hideXr(xrT);
        idle(warga, -1.9, 1.3, 'smile'); idle(anak, 1.8, 1.8, 'grin');
        [ayah, peneliti, tetangga].forEach(a => a.p.draw({ pos: new THREE.Vector3(-9, -9, -9), yaw: 0 }, { t: ts }));
      } else if (shot >= 3) {
        chipDarat.visible = chipBajo.visible = false; glasses.group.visible = crate.visible = false;
        hideXr(xrW); hideXr(xrT);
        cast.forEach(a => a.p.draw({ pos: new THREE.Vector3(-9, -9, -9), yaw: 0 }, { t: ts }));
      } else { // turnaround: baris depan menghadap kamera, baris belakang samping
        chipDarat.visible = chipBajo.visible = false; glasses.group.visible = crate.visible = false;
        hideXr(xrW); hideXr(xrT);
        cast.forEach((a, i) => idle(a, -1.64 + i * .82, Math.PI / 2 + .12, ['smile', 'grin', 'calm', 'smile', 'proud'][i]));
      }
    },
    subjects(t) { this.update(t, t); return []; }, contacts() { return []; } };
}
