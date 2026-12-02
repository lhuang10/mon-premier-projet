// 04_science.js — s22–s29: why (the brain cleans itself), subscribe, rats, the genetic disease, the patient.
import { E, V, S, registerShot, mood, layer, ease, prog, clamp, lerp, shake, glow, alpha, text, FONTS, rr, circle, ring, seg, rng, backdrop, veil } from '/engine/core.js';
import { drawFigure, POSES } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { brain, brainPath } from '../sets/cerveau.js';
import { hopital, hopGround } from '../sets/hopital.js';
import { camY, bigNum, voidBg, wash, subscribePill, glitch } from './_util.js';

// s22 — "Pourquoi ?"
registerShot('s22', { draw(g, t, info) {
  voidBg(g, t, { glow: S().ui.gold, ga: 0.15 });
  FX.speedLines(g, t, { cx: E.W / 2, cy: E.H * 0.42, count: 60, a: 0.25 });
  bigNum(g, 'POURQUOI ?', E.W / 2, E.H * 0.42, 150 * (1 + 0.08 * t), t, { start: 0, spacing: 6 });
} });

// shared brain board with flowing particles. mode 'clean' = gold particles leave via the stem; 'dirty' = red waste piles up
function brainBoard(g, t, mode) {
  UI.blueprint(g); const gold = S().ui.gold, red = S().ui.accent, c = UI.bpStroke();
  const x = E.W / 2, y = E.H * 0.42, r = 330;
  const dirtyK = mode === 'dirty' ? ease.inOut(prog(t, 0.1, 1.6)) : 0;
  brain(g, x, y, r, { color: mode === 'dirty' ? (dirtyK > 0.5 ? red : c) : c });
  g.save(); brainPath(g, x, y, r); g.clip();
  const R = rng(17);
  if (mode === 'clean') {
    for (let i = 0; i < 70; i++) { const px0 = x - r + R() * 2 * r, py0 = y - r + R() * 1.6 * r, ph = (t * 0.6 + R()) % 1;
      const px = lerp(px0, x + r * 0.14, ph * ph), py = lerp(py0, y + r * 0.7, ph); circle(g, px, py, 7, alpha(gold, 0.9 * Math.sin(ph * Math.PI))); }
    for (let k = 0; k < 3; k++) { const yy = y - r + ((t * 0.5 + k / 3) % 1) * 1.8 * r; g.fillStyle = alpha('#6ad8ff', 0.12); g.fillRect(x - r, yy, 2 * r, 40); }
  } else {
    const n = Math.round(10 + 110 * dirtyK);
    for (let i = 0; i < n; i++) { const px = x - r * 0.9 + R() * 1.8 * r, py = y - r * 0.8 + R() * 1.4 * r, s = 6 + R() * 10; circle(g, px + Math.sin(t * 2 + i) * 3, py, s, alpha(red, 0.75)); }
  }
  g.restore();
  if (mode === 'clean') { for (let i = 0; i < 8; i++) { const ph = (t * 0.8 + i / 8) % 1; circle(g, x + r * 0.15, y + r * (0.65 + ph * 0.6), 6, alpha(gold, 1 - ph)); } }
  return { x, y, r, dirtyK };
}
// s23 — "Parce que pendant ton sommeil, ton cerveau fait le ménage."
registerShot('s23', { draw(g, t) {
  brainBoard(g, t, 'clean');
  bigNum(g, 'NETTOYAGE', E.W / 2, E.H * 0.12, 110, t, { start: 1.0, color: S().ui.gold, spacing: 8 });
  UI.readout(g, { label: 'PENDANT', value: 'LE SOMMEIL', x: E.W / 2, y: E.H * 0.67, align: 'center', size: 56, color: '#9fe0ff', a: ease.out(prog(t, 0.2, 0.5)) });
} });
// s24 — "Sans sommeil, les déchets s'accumulent."
registerShot('s24', { draw(g, t) {
  const { dirtyK } = brainBoard(g, t, 'dirty');
  bigNum(g, 'DÉCHETS', E.W / 2, E.H * 0.12, 120, t, { start: 0.7, color: S().ui.accent, spacing: 8 });
  const x0 = E.W / 2 - 330, w = 660, y = E.H * 0.68;
  rr(g, x0, y - 22, w, 44, 22); g.fillStyle = alpha(S().ui.accent, 0.15); g.fill();
  rr(g, x0, y - 22, Math.max(44, w * dirtyK), 44, 22); g.fillStyle = S().ui.accent; g.fill(); glow(g, x0 + w * dirtyK, y, 70, S().ui.accent, 0.6);
  wash(g, '#ff2010', 0.2 * dirtyK);
} });

// s25 — "Abonne-toi maintenant, parce que la suite est encore pire."
registerShot('s25', { draw(g, t, info) {
  voidBg(g, t, { glow: '#ff3a2a', ga: 0.16 });
  const tap = 0.9, on = t > tap, cx = E.W / 2, cy = E.H * 0.4;
  const s = (on ? 1 + 0.12 * Math.exp(-(t - tap) * 6) * Math.cos((t - tap) * 20) : ease.outBack(prog(t, 0, 0.35))) * 1.25;
  subscribePill(g, cx, cy, s, on, t - tap);
  // the tapping finger
  const k = t < tap ? ease.inOut(prog(t, 0.3, tap)) : 1 - ease.inOut(prog(t, tap + 0.15, tap + 0.6));
  const fx = lerp(E.W + 120, cx + 120, k), fy = lerp(E.H * 0.75, cy + 30, k), ink = S().ink;
  seg(g, [[fx + 40, fy + 60], [E.W + 300, fy + 420]], 110, ink); seg(g, [[fx + 40, fy + 60], [E.W + 300, fy + 420]], 70, '#d64a33');
  seg(g, [[fx, fy], [fx + 40, fy + 60]], 34, ink); circle(g, fx + 50, fy + 90, 60, ink);
  if (on) { FX.rings(g, cx + 120, cy + 30, t - tap, { count: 3, r0: 40, r1: 360, speed: 1.6, color: '#ffffff', a: 0.6 * (1 - prog(t, tap, tap + 1)) }); for (let i = 0; i < 6; i++) FX.sparkle(g, cx - 260 + i * 104, cy - 130 + Math.sin(i * 2) * 40, 22, '#fff3dc', clamp(1 - (t - tap - i * 0.05) * 1.2)); }
  bigNum(g, 'LA SUITE', E.W / 2, E.H * 0.58, 104, t, { start: 1.25, color: S().ui.cream, spacing: 8 });
  bigNum(g, 'EST PIRE…', E.W / 2, E.H * 0.66, 116, t, { start: 1.75, color: S().ui.accent, spacing: 8 });
} });

// s26 — "Des rats privés totalement de sommeil sont morts en quelques semaines."
function rat(g, x, y, s, c, t, still) {
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = c; g.lineWidth = 4; g.lineCap = 'round';
  g.beginPath(); g.ellipse(0, 0, 60, 30, 0, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(55, -10); g.lineTo(100, 4); g.lineTo(55, 18); g.stroke(); circle(g, 82, -2, 3.5, c);
  g.beginPath(); g.arc(52, -24, 11, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(-58, 6); g.quadraticCurveTo(-110, still ? 30 : 30 + Math.sin(t * 6) * 16, -150, 0); g.stroke();
  for (const lx of [-30, 30]) seg(g, [[lx, 26], [lx + (still ? 0 : Math.sin(t * 10 + lx) * 6), 44]], 4, c);
  g.restore();
}
registerShot('s26', { draw(g, t, info) {
  UI.blueprint(g); const c = UI.bpStroke(), red = S().ui.accent, gold = S().ui.gold;
  const cx = E.W / 2, cy = E.H * 0.43, w = 800, h = 520;
  rr(g, cx - w / 2, cy - h / 2, w, h, 14); g.strokeStyle = c; g.lineWidth = 5; g.stroke();
  for (let i = 1; i < 14; i++) seg(g, [[cx - w / 2 + i * w / 14, cy - h / 2], [cx - w / 2 + i * w / 14, cy + h / 2]], 2, alpha(c, 0.4));
  const fade = ease.inOut(prog(t, 1.4, 2.9));
  [[-200, -110], [140, -40], [-60, 140]].forEach(([dx, dy], i) => rat(g, cx + dx + (1 - fade) * Math.sin(t * 2 + i) * 30, cy + dy, 1, alpha(fade > 0.5 ? red : c, 1 - fade * 0.6), t, fade > 0.5));
  const wk = Math.min(3, 1 + Math.floor(prog(t, 0.4, 2.6) * 3));
  UI.readout(g, { label: 'SEMAINE', value: String(wk), x: E.W / 2, y: E.H * 0.16, align: 'center', size: 110, color: wk >= 3 ? red : gold, a: ease.out(prog(t, 0.2, 0.5)) });
  text(g, 'PRIVÉS DE SOMMEIL', E.W / 2, E.H * 0.67, { size: 50, color: S().ui.cream, font: FONTS.ui, weight: 900, spacing: 4, alpha: ease.out(prog(t, 0.4, 0.7)) });
} });

// s27 — "Et chez l'humain ? Il existe une maladie génétique très rare :"
registerShot('s27', { draw(g, t, info) {
  UI.blueprint(g); const c = UI.bpStroke(), red = S().ui.accent, gold = S().ui.gold;
  const cx = E.W / 2, y0 = E.H * 0.2, y1 = E.H * 0.68, amp = 190, ph = t * 2.2, k = ease.out(prog(t, 0.1, 0.8));
  const N = 22;
  for (let i = 0; i < N; i++) {
    const y = lerp(y0, y1, i / (N - 1)), a = ph + i * 0.5, xa = cx + Math.sin(a) * amp * k, xb = cx - Math.sin(a) * amp * k, front = Math.cos(a);
    const hot = i === 13 && t > 0.9;
    seg(g, [[xa, y], [xb, y]], hot ? 9 : 4, hot ? red : alpha(c, 0.5));
    if (hot) glow(g, cx, y, 160, red, 0.5 + 0.3 * Math.sin(t * 8));
    circle(g, xa, y, 11, front > 0 ? gold : alpha(gold, 0.45)); circle(g, xb, y, 11, front < 0 ? c : alpha(c, 0.45));
  }
  UI.readout(g, { label: 'MALADIE', value: 'GÉNÉTIQUE', x: E.W / 2, y: E.H * 0.1, align: 'center', size: 76, color: gold, a: ease.out(prog(t, 1.0, 1.3)) });
  bigNum(g, 'TRÈS RARE', E.W / 2, E.H * 0.73, 96, t, { start: 1.9, color: red, spacing: 8 });
} });

// s28 — "l'insomnie fatale familiale."
registerShot('s28', { draw(g, t, info) {
  backdrop(g, ['#0a0204', '#2a0608', '#4a0a0c']); glow(g, E.W / 2, E.H * 0.45, E.W, '#ff2a1a', 0.22);
  FX.dust(g, t, { count: 50, color: '#ffb0a0', a: 0.35 });
  const z = 1 + 0.05 * t;
  g.save(); g.translate(E.W / 2, E.H * 0.45); g.scale(z, z); g.translate(-E.W / 2, -E.H * 0.45);
  bigNum(g, 'INSOMNIE', E.W / 2, E.H * 0.36, 150, t, { start: 0.0, color: S().ui.cream, spacing: 8 });
  bigNum(g, 'FATALE', E.W / 2, E.H * 0.46, 190, t, { start: 0.35, color: S().ui.accent, spacing: 10 });
  bigNum(g, 'FAMILIALE', E.W / 2, E.H * 0.55, 120, t, { start: 0.75, color: S().ui.cream, spacing: 8 });
  g.restore();
  glitch(g, t, 0.4, 33);
} });

// s29 — "Le cerveau perd la capacité de dormir... et elle ne pardonne pas."
registerShot('s29', { draw(g, t, info) {
  const GY = hopGround(), z = lerp(1.42, 1.12, ease.inOut(t / info.dur));
  const cam = { z, x: -40, y: camY(z, GY - 140, E.H * 0.52) };
  hopital(g, t, cam, { expr: 'sad', ecgColor: '#ff4a3a', ecgSpeed: 0.7, bpm: '♥ 48' });
  FX.dust(g, t, { count: 30, color: '#cfe0ff', a: 0.25 });
  veil(g, '#000000', 0.55 * ease.inOut(prog(t, 1.8, info.dur)));
  wash(g, '#3040ff', 0.2);
} });
