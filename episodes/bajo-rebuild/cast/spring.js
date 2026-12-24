// cast/spring.js — spring/inertialization/pole sadar-layar loop31 (dari qc/loop31-prep-acting/acting31.js).
// Formula closed-form osilator teredam kelas wobble/math (MIT) ditulis ulang; murni f(t), scrub aman.
export const clamp31 = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export function springAt(t, { from = 0, to = 1, smoothTime = .5, zeta = .7, v0 = 0 } = {}) {
  if (t <= 0) return { x: from, v: v0 };
  const om = 2 / Math.max(1e-4, smoothTime), d0 = from - to;
  let pp, pv, vp, vv;
  if (Math.abs(zeta - 1) < 1e-4) { const e = Math.exp(-om * t);
    pp = e * (1 + om * t); pv = e * t; vp = -e * om * om * t; vv = e * (1 - om * t);
  } else if (zeta < 1) { const za = -om * zeta, wd = om * Math.sqrt(1 - zeta * zeta), e = Math.exp(za * t), c = Math.cos(wd * t), s = Math.sin(wd * t);
    pp = e * (c - za * s / wd); pv = e * s / wd; vp = -e * om * om * s / wd; vv = e * (c + za * s / wd);
  } else { const za = -om * zeta, zb = om * Math.sqrt(zeta * zeta - 1), r1 = za - zb, r2 = za + zb, den = r1 - r2, e1 = Math.exp(r1 * t), e2 = Math.exp(r2 * t);
    pp = (r1 * e2 - r2 * e1) / den; pv = (e1 - e2) / den; vp = om * om * (e2 - e1) / den; vv = (r1 * e1 - r2 * e2) / den; }
  return { x: to + pp * d0 + pv * v0, v: vp * d0 + vv * v0 };
}
export const inertialAt = (t, offset0, vel0 = 0, smoothTime = .35) =>
  springAt(t, { from: offset0, to: 0, smoothTime, zeta: 1, v0: vel0 }).x;
export const reactPulse = (t, t0, amp = 1, smoothTime = .45, zeta = .55) =>
  t < t0 ? 0 : amp * springAt(t - t0, { from: 0, to: 1, smoothTime, zeta }).x;
// Pole siku sadar-layar: sign -1 siku kiri layar, +1 kanan; camRight vektor kanan kamera dunia.
export const screenPole = (sign, camRight = [1, 0, 0], down = .3, out = 1) =>
  [camRight[0] * sign * out, camRight[1] * sign * out - down, camRight[2] * sign * out];
