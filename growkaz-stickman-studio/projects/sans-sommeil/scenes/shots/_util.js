// _util.js — shared helpers for this video (files starting with _ are not auto-loaded; import them).
import { E, V, S, text, FONTS, alpha, glow, ease, prog, clamp, rng, rr, circle, ring, seg, linGrad, backdrop, mood } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

// cam.y that puts world y `worldY` at screen y `screenY` for zoom z
export const camY = (z, worldY, screenY) => worldY - E.H / 2 - (screenY - E.H / 2) / z;

export function bigNum(g, str, x, y, size, t, o = {}) {
  const st = o.start || 0, k = ease.outBack(prog(t, st, st + 0.35)); if (k <= 0) return;
  const c = o.color || S().ui.gold;
  g.save(); g.translate(x, y); g.scale(k, k);
  text(g, str, 0, 0, { size, color: c, glow: 46, glowColor: alpha(c, 0.75), font: o.font || FONTS.title, weight: 900, spacing: o.spacing ?? 4, alpha: o.a ?? 1, stroke: o.stroke ?? size * 0.05, strokeColor: 'rgba(0,0,0,.55)' });
  g.restore();
}
export function pop(t, a, b = a + 0.3) { return ease.outBack(prog(t, a, b)); }

// top badge (day counter etc.), centred in 9:16 so it stays out of platform UI
export function dayBadge(g, str, t, start = 0, o = {}) {
  const k = pop(t, start, start + 0.3); if (k <= 0) return;
  const c = o.color || S().ui.gold, y = o.y ?? E.H * 0.13, size = o.size ?? V(60, 84);
  g.save(); g.translate(E.W / 2, y); g.scale(k, k);
  const w = size * (str.length * 0.62 + 1.2);
  rr(g, -w / 2, -size * 0.75, w, size * 1.5, size * 0.75); g.fillStyle = 'rgba(8,10,16,.72)'; g.fill(); g.strokeStyle = alpha(c, 0.8); g.lineWidth = 4; g.stroke();
  text(g, str, 0, 2, { size, color: c, glow: 24, glowColor: alpha(c, 0.7), font: FONTS.ui, weight: 900, spacing: 3 });
  g.restore();
}
// horizontal RGB glitch bars
export function glitch(g, t, amt = 1, seed = 1) {
  const r = rng(seed + Math.floor(t * 14)); g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < Math.round(8 * amt); i++) { const y = r() * E.H, h = 4 + r() * 46; g.fillStyle = alpha(i % 2 ? '#ff2a6a' : '#2affe0', 0.1 * amt); g.fillRect((r() - 0.5) * 80, y, E.W, h); }
  g.restore();
}
// eyes that glow in the dark
export function glowEyes(g, pts, r = 9, color = '#ffffff', a = 1) {
  for (const [x, y] of pts) { glow(g, x, y, r * 7, color, 0.5 * a); circle(g, x, y, r, alpha(color, a)); }
}
// red rubber stamp slamming down
export function stamp(g, str, x, y, t, start, o = {}) {
  const k = prog(t, start, start + 0.18); if (k <= 0) return;
  const c = o.color || S().ui.accent, size = o.size || V(80, 96), s = 2.4 - 1.4 * ease.out(k);
  g.save(); g.translate(x, y); g.rotate(o.rot ?? -0.18); g.scale(s, s); g.globalAlpha *= clamp(k * 1.4);
  g.font = `900 ${size}px "${FONTS.ui}"`; const w = g.measureText(str).width + size * 0.9;
  rr(g, -w / 2, -size * 0.8, w, size * 1.6, 16); g.strokeStyle = c; g.lineWidth = size * 0.1; g.stroke();
  text(g, str, 0, 4, { size, color: c, font: FONTS.ui, weight: 900, spacing: 4, glow: 18, glowColor: alpha(c, 0.6) });
  g.restore();
}
// red subscribe pill with a bell; on = already subscribed
export function subscribePill(g, x, y, s, on, t = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  rr(g, -230, -62, 460, 124, 62); g.fillStyle = on ? '#3a3a46' : '#e0302a'; g.fill();
  if (!on) glow(g, 0, 0, 380, '#ff3a2a', 0.35);
  text(g, on ? 'ABONNÉ ✓' : "S'ABONNER", 30, 4, { size: 54, color: '#ffffff', font: FONTS.ui, weight: 900, spacing: 1 });
  // bell
  g.save(); g.translate(-160, 0); g.rotate(on ? Math.sin(t * 30) * 0.35 * Math.exp(-t * 2) : 0);
  g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-26, 16); g.quadraticCurveTo(-26, -30, 0, -32); g.quadraticCurveTo(26, -30, 26, 16); g.lineTo(32, 22); g.lineTo(-32, 22); g.closePath(); g.fill(); circle(g, 0, 30, 8, '#ffffff');
  g.restore(); g.restore();
}
// a dark void background with a soft key glow
export function voidBg(g, t, o = {}) {
  const M = mood('void'); backdrop(g, o.colors || M.sky);
  glow(g, E.W / 2, o.gy ?? E.H * 0.45, E.W * 0.9, o.glow || M.rim, o.ga ?? 0.18);
  FX.dust(g, t, { count: 40, color: '#cfe0ff', a: 0.25 });
}
// soft-light colour wash (tints the whole frame)
export function wash(g, color, a) { g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = alpha(color, a); g.fillRect(0, 0, E.W, E.H); g.restore(); }
// the 4 'Z' of sleep
export function zzz(g, x, y, t, c = '#fff3dc') {
  for (let i = 0; i < 3; i++) { const ph = (t * 0.5 + i / 3) % 1; text(g, 'Z', x + ph * 90 + i * 10, y - ph * 200, { size: 46 + i * 14, color: c, alpha: Math.sin(ph * Math.PI) * 0.9, font: FONTS.title, weight: 900, glow: 14, glowColor: alpha(c, 0.6) }); }
}
// dark gradient at the top of the frame so on-screen text stays readable over bright sets
export function topShade(g, h = E.H * 0.34, a = 0.75) { g.fillStyle = linGrad(g, 0, 0, 0, h, [alpha('#000000', a), alpha('#000000', 0)]); g.fillRect(0, 0, E.W, h); }
