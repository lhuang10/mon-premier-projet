// sets/cerveau.js — blueprint brain (side view) used by the science shots.
import { E, V, S, circle, glow, alpha, seg, ring } from '/engine/core.js';

export function brainPath(g, x, y, r) {   // stylised brain outline (two lobes + cerebellum)
  g.beginPath();
  g.moveTo(x - r * 0.95, y + r * 0.1);
  g.bezierCurveTo(x - r * 1.05, y - r * 0.6, x - r * 0.45, y - r * 0.95, x + r * 0.05, y - r * 0.82);
  g.bezierCurveTo(x + r * 0.55, y - r * 0.95, x + r * 1.05, y - r * 0.55, x + r * 0.98, y + r * 0.02);
  g.bezierCurveTo(x + r * 0.95, y + r * 0.45, x + r * 0.55, y + r * 0.6, x + r * 0.2, y + r * 0.55);
  g.bezierCurveTo(x + r * 0.05, y + r * 0.75, x - r * 0.3, y + r * 0.72, x - r * 0.45, y + r * 0.55);
  g.bezierCurveTo(x - r * 0.8, y + r * 0.55, x - r * 0.95, y + r * 0.35, x - r * 0.95, y + r * 0.1);
  g.closePath();
}
export const LOBES = (x, y, r) => [[x - r * 0.55, y - r * 0.3], [x - r * 0.05, y - r * 0.5], [x + r * 0.5, y - r * 0.3], [x + r * 0.55, y + r * 0.22], [x - r * 0.45, y + r * 0.25], [x + r * 0.02, y + r * 0.05]];
export function brain(g, x, y, r, o = {}) {
  const c = o.color || S().ui.blueprint;
  brainPath(g, x, y, r); g.fillStyle = alpha(c, 0.08); g.fill(); g.strokeStyle = c; g.lineWidth = 6; g.stroke();
  g.save(); brainPath(g, x, y, r); g.clip(); g.strokeStyle = alpha(c, 0.45); g.lineWidth = 3;
  for (let i = 0; i < 7; i++) { g.beginPath(); const yy = y - r * 0.7 + i * r * 0.2; g.moveTo(x - r, yy); for (let k = 0; k <= 12; k++) g.lineTo(x - r + k * r / 6, yy + Math.sin(k * 1.7 + i) * r * 0.06); g.stroke(); }
  g.restore();
  seg(g, [[x + r * 0.1, y + r * 0.6], [x + r * 0.18, y + r * 1.05]], 10, c);   // brain stem
}
