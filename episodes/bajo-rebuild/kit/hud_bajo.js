// kit/hud_bajo.js — label anotasi in-world beat 3-7 (loop1/hud.md §3-4.4):
// pelat ukur kecil sudut siku di ruang dunia (plane, depthTest hidup, ikut
// perspektif/oklusi/haze), satu baris, tanpa pil/sublabel/ikon game.
// Jangkar fisik diatur pemanggil (tali jangkar / tombak); tick pendek ke benda.
import * as THREE from 'three';

export function makeHudChip(ctx, kind = 'time') { // loop21 canvas per tag
  const CW = 512, CH = 192; // loop27 canvas depth/time aspek 2,67 = pelat, glyph tidak melar
  const cv = document.createElement('canvas'); cv.width = CW; cv.height = CH;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; // loop41 HUD anisotropy tajam
  const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, opacity: 0,
    roughness: .92, depthTest: true, depthWrite: false, side: THREE.DoubleSide });
  const spr = new THREE.Mesh(new THREE.PlaneGeometry(.26, .0975), mat); // loop38 pelat depth/time cap px aspek 2,67 glyph tajam
  spr.renderOrder = 12; spr.visible = false; spr.frustumCulled = false; ctx.scene.add(spr);
  // tick ukur pendek dari tepi pelat ke titik jangkar benda
  const tick = new THREE.Mesh(new THREE.CylinderGeometry(.011, .011, 1, 6), // loop17 tick klem ramping
    new THREE.MeshBasicMaterial({ color: '#e8e0cc', transparent: true, opacity: 0, depthTest: true }));
  tick.renderOrder = 12; tick.visible = false; tick.frustumCulled = false; ctx.scene.add(tick);
  const _d = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0), _a = new THREE.Vector3();
  let cur = '';
  // set(text, sub, x,y,z, opacity, anchor?) — sub lama diabaikan (dilarang hud.md);
  // anchor = Vector3 titik benda yang disentuh tick (tali/tombak/bahu).
  function set(text, sub, x, y, z, opacity, anchor) { spr.userData.text = text; // loop46 dump teks HUD nol absen
    if (text !== cur) { cur = text; const c = cv.getContext('2d');
      c.clearRect(0, 0, CW, CH);
      c.beginPath(); c.roundRect(4, 8, CW - 8, CH - 16, 10); // loop21
      c.fillStyle = 'rgba(255,244,214,.96)'; c.fill(); // loop9 HUD krem terbaca, bukan slate dek
      c.lineWidth = 3; c.strokeStyle = 'rgba(232,224,204,.45)'; c.stroke();
      c.fillStyle = 'rgba(232,224,204,.16)';                     // aus garam di tepi
      for (let i = 0; i < 26; i++) c.fillRect(10 + (i * 67) % (CW - 20), 20 + (i * 37) % (CH - 44), 5, 2);
      c.fillStyle = '#2a1c14'; c.textAlign = 'center'; c.textBaseline = 'middle'; // loop9 HUD teks gelap
      c.font = '800 140px CapFont, "Noto Sans", sans-serif'; const tw = c.measureText(text).width; if (tw > CW - 42) c.font = `800 ${Math.floor(140 * (CW - 42) / tw)}px CapFont, "Noto Sans", sans-serif`; // loop24 glyph depth/time besar
      c.fillText(text, CW / 2, CH / 2 + 2);
      tex.needsUpdate = true; }
    spr.position.set(x, y, z);
    // loop6 kompensasi jarak: lantai ukuran layar di wide, tanpa zoom terbaca
    if (ctx.camera) { const dist = ctx.camera.position.distanceTo(spr.position);
      const k = Math.max(.72, Math.min(.95, 3.9 / dist)) * (kind === 'time' ? 1.62 : 1.10); spr.scale.set(k, k, 1); spr.userData.kJarak = k; spr.userData.faktor = kind === 'time' ? 1.62 : 1.10; } // loop47 HUD time depth naik lantai spike margin dijaga
    // bidang pelat: yaw mengikuti kamera diklem ±25° dari hadap +Z dunia,
    // jadi tetap terbaca tapi berparallax/memendek perspektif, bukan billboard
    if (ctx.camera) { const cam = ctx.camera.position;
      const yawToCam = Math.atan2(cam.x - x, cam.z - z);
      spr.rotation.set(0, Math.max(-.44, Math.min(.44, yawToCam)), Math.sin(x * 3.1 + z) * .03); }
    mat.opacity = Math.max(0, Math.min(1, opacity));
    spr.visible = mat.opacity > .02;
    if (anchor && spr.visible) {
      _a.set(x, y, z); _d.subVectors(anchor, _a);
      const halfW = .13 * spr.scale.x; const full = _d.length(), len = Math.max(.02, full - halfW); spr.userData.anchorPos = anchor.clone(); spr.userData.tickEndPos = _a.clone().addScaledVector(_d.clone().normalize(), halfW + len); // loop55 tick menyentuh anchor tickGap nol terukur
      tick.position.copy(_a).addScaledVector(_d.clone().normalize(), halfW + len / 2); // loop21
      tick.scale.set(1, len, 1);
      tick.quaternion.setFromUnitVectors(_up, _d.normalize());
      tick.material.opacity = mat.opacity * .95; tick.visible = true;
    } else tick.visible = false;
  }
  return { set, sprite: spr };
}
