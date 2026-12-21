// kit/hud_bajo.js — label anotasi in-world beat 3-7 (loop1/hud.md §3-4.4):
// pelat ukur kecil sudut siku di ruang dunia (plane, depthTest hidup, ikut
// perspektif/oklusi/haze), satu baris, tanpa pil/sublabel/ikon game.
// Jangkar fisik diatur pemanggil (tali jangkar / tombak); tick pendek ke benda.
import * as THREE from 'three';

export function makeHudChip(ctx) {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 144;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, opacity: 0,
    roughness: .92, depthTest: true, depthWrite: false, side: THREE.DoubleSide });
  const spr = new THREE.Mesh(new THREE.PlaneGeometry(.34, .108), mat); // loop16 pelat HUD kecil, glyph isi canvas
  spr.renderOrder = 12; spr.visible = false; spr.frustumCulled = false; ctx.scene.add(spr);
  // tick ukur pendek dari tepi pelat ke titik jangkar benda
  const tick = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, 1, 6), // loop14 tick HUD // loop13 tick ramping
    new THREE.MeshBasicMaterial({ color: '#e8e0cc', transparent: true, opacity: 0, depthTest: true }));
  tick.renderOrder = 12; tick.visible = false; tick.frustumCulled = false; ctx.scene.add(tick);
  const _d = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0), _a = new THREE.Vector3();
  let cur = '';
  // set(text, sub, x,y,z, opacity, anchor?) — sub lama diabaikan (dilarang hud.md);
  // anchor = Vector3 titik benda yang disentuh tick (tali/tombak/bahu).
  function set(text, sub, x, y, z, opacity, anchor) {
    if (text !== cur) { cur = text; const c = cv.getContext('2d');
      c.clearRect(0, 0, 512, 144);
      c.beginPath(); c.roundRect(4, 8, 504, 128, 10);           // loop16 pelat isi canvas, padding kecil
      c.fillStyle = 'rgba(255,244,214,.96)'; c.fill(); // loop9 HUD krem terbaca, bukan slate dek
      c.lineWidth = 3; c.strokeStyle = 'rgba(232,224,204,.45)'; c.stroke();
      c.fillStyle = 'rgba(232,224,204,.16)';                     // aus garam di tepi
      for (let i = 0; i < 26; i++) c.fillRect(10 + (i * 67) % 492, 20 + (i * 37) % 100, 5, 2);
      c.fillStyle = '#2a1c14'; c.textAlign = 'center'; c.textBaseline = 'middle'; // loop9 HUD teks gelap
      c.font = '700 118px CapFont, "Noto Sans", sans-serif'; const tw = c.measureText(text).width; if (tw > 460) c.font = `700 ${Math.floor(118 * 460 / tw)}px CapFont, "Noto Sans", sans-serif`; // loop16 glyph >=55% canvas
      c.fillText(text, 256, 74);
      tex.needsUpdate = true; }
    spr.position.set(x, y, z);
    // loop6 kompensasi jarak: lantai ukuran layar di wide, tanpa zoom terbaca
    if (ctx.camera) { const dist = ctx.camera.position.distanceTo(spr.position);
      const k = Math.max(1, Math.min(1.08, dist / 4.6)); spr.scale.set(k, k, 1); } // loop16 cap skala HUD lebih kecil
    // bidang pelat: yaw mengikuti kamera diklem ±25° dari hadap +Z dunia,
    // jadi tetap terbaca tapi berparallax/memendek perspektif, bukan billboard
    if (ctx.camera) { const cam = ctx.camera.position;
      const yawToCam = Math.atan2(cam.x - x, cam.z - z);
      spr.rotation.set(0, Math.max(-.44, Math.min(.44, yawToCam)), Math.sin(x * 3.1 + z) * .03); }
    mat.opacity = Math.max(0, Math.min(1, opacity));
    spr.visible = mat.opacity > .02;
    if (anchor && spr.visible) {
      _a.set(x, y, z); _d.subVectors(anchor, _a);
      const full = _d.length(), len = Math.min(.16, Math.max(.02, full - .20 * spr.scale.x)); // loop16 tick pendek
      tick.position.copy(_a).addScaledVector(_d.clone().normalize(), .20 * spr.scale.x + len / 2); // loop16
      tick.scale.set(1, len, 1);
      tick.quaternion.setFromUnitVectors(_up, _d.normalize());
      tick.material.opacity = mat.opacity * .95; tick.visible = true;
    } else tick.visible = false;
  }
  return { set, sprite: spr };
}
