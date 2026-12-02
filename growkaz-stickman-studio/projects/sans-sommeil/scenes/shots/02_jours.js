// 02_jours.js — s07–s16: 24 h, 48 h, micro-sleeps, day 3, day 4.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, shake, glow, alpha, text, FONTS, seg, circle, rng } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, walkPose, bigFace, headPos } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { chambre, chambreGround, BED } from '../sets/chambre.js';
import { brain, LOBES } from '../sets/cerveau.js';
import { TOI } from '../cast.js';
import { camY, bigNum, dayBadge, glitch, glowEyes, wash, voidBg } from './_util.js';

const eyesOf = (o) => { const [hx, hy, r] = headPos(o), f = o.facing ?? 1; return [[hx + f * r * 0.12, hy - r * 0.05], [hx + f * r * 0.5, hy - r * 0.05]]; };

// s07 — "Vingt-quatre heures. Tes yeux brûlent."
registerShot('s07', { draw(g, t, info) {
  const GY = chambreGround(), z = lerp(1.3, 1.42, ease.inOut(t / info.dur));
  const cam = { z, x: 30, y: camY(z, GY - 200, E.H * 0.55) };
  const { M } = chambre(g, t, cam, { mood: 'dusk', lampOn: false, clockT: 7 * 3600 + t * 40 });
  const o = { x: E.W / 2 + 40, y: GY, s: V(1.7, 1.8), facing: -1, outfit: TOI, pose: breathe(posesAt(t, [[0, POSES.stand], [1.0, POSES.facepalm]]), t, 1, 3), expr: t > 1.0 ? 'sad' : 'sleepy', rim: { color: M.rim, dir: [0.3, -1], w: 5 } };
  layer(g, cam, 1, (g) => { drawFigure(g, o); if (t > 1.1) for (const [x, y] of eyesOf(o)) glow(g, x, y, 60, '#ff3020', 0.55 + 0.2 * Math.sin(t * 9)); });
  FX.dust(g, t, { count: 50, color: '#ffe2bd', a: 0.35 });
  dayBadge(g, '24 H', t, 0.1);
  wash(g, '#ff4020', 0.18 * ease.out(prog(t, 1.1, 1.6)));
} });

// s08 — "Tes réflexes sont aussi lents que si tu avais trop bu."  double vision walk
function walkScene(g, t, cam, dx) {
  const GY = chambreGround(); const c = { ...cam, x: cam.x + dx };
  const { M } = chambre(g, t, c, { mood: 'dusk', lampOn: false, bed: false });
  layer(g, c, 1, (g) => drawFigure(g, { x: E.W / 2 - 160 + t * 70, y: GY, s: V(1.7, 1.8), facing: 1, rot: Math.sin(t * 2.2) * 0.12, outfit: TOI, pose: walkPose(t * Math.PI * 2 * 0.55), expr: 'confused', blink: (t % 1.2) > 0.9, rim: { color: M.rim, dir: [-0.3, -1], w: 5 } }));
}
registerShot('s08', { draw(g, t, info) {
  const GY = chambreGround(), z = 1.32 + 0.04 * Math.sin(t * 1.5);
  const cam = { z, x: 20, y: camY(z, GY - 200, E.H * 0.55), r: Math.sin(t * 1.7) * 0.05 };
  walkScene(g, t, cam, 0);
  g.save(); g.globalAlpha = 0.32; walkScene(g, t - 0.12, cam, 34 + 26 * Math.sin(t * 2.5)); g.restore();
  FX.dust(g, t, { count: 40, color: '#ffe2bd', a: 0.3 });
  UI.readout(g, { label: 'RÉFLEXES', value: '≈ IVRE', x: E.W / 2, y: E.H * 0.16, align: 'center', size: 96, color: S().ui.accent, a: ease.out(prog(t, 0.5, 0.8)) });
  dayBadge(g, '24 H', t, -1, { y: E.H * 0.07, size: 48 });
} });

// s09 — "Et ce n'est que le début."
registerShot('s09', { draw(g, t) {
  blurLayer(g, 14, (g) => chambre(g, t, { z: 1.6, x: -80, y: 60 }, { mood: 'night', lampOn: false })); veil(g, '#05060c', 0.45);
  const M = mood('night'); const r = V(320, 360) * (1 + 0.1 * t);
  bigFace(g, E.W / 2, E.H * 0.58, r, { outfit: TOI, expr: 'worried', blink: (t % 0.8) > 0.45, rimColor: M.rim, rimSide: 1, tilt: -0.05 * t });
  wash(g, '#3040ff', 0.25);
} });

// s10 — "Quarante-huit heures."  24 H flips to 48 H
registerShot('s10', { draw(g, t) {
  voidBg(g, t, { glow: '#ff6a3a', ga: 0.12 });
  g.save(); g.globalAlpha = 0.5; FX.clock(g, E.W / 2, E.H * 0.42, 330, 3600 * 24 + t * 8000, { face: '#141824', ink: '#3a4466', red: '#ff5a3a' }); g.restore();
  glow(g, E.W / 2, E.H * 0.42, 500, '#ff6a3a', 0.2);
  const k = ease.inOut(prog(t, 0.25, 0.55));
  g.save(); g.beginPath(); g.rect(0, E.H * 0.33, E.W, E.H * 0.2); g.clip();
  bigNum(g, '24 H', E.W / 2, E.H * 0.43 - k * 260, 210, 1, { a: 1 - k });
  bigNum(g, '48 H', E.W / 2, E.H * 0.43 + (1 - k) * 260, 230, 1, { color: S().ui.accent, a: k });
  g.restore();
  FX.speedLines(g, t, { cx: E.W / 2, cy: E.H * 0.43, count: 50, a: 0.3 * (1 - prog(t, 0.55, 0.9)) });
} });

// s11 — "Ton cerveau s'éteint tout seul, quelques secondes, les yeux grands ouverts."  blackouts, eyes stay lit
const OFF = [[0.85, 1.25], [1.75, 2.1], [2.45, 2.75]];
registerShot('s11', { draw(g, t, info) {
  const GY = chambreGround(), z = lerp(1.38, 1.48, ease.inOut(t / info.dur));
  const cam = { z, x: 80, y: camY(z, GY - 200, E.H * 0.55) };
  const off = OFF.some(([a, b]) => t > a && t < b);
  const { M } = chambre(g, t, cam, { mood: 'night', bed: false, desk: true, screenOn: off ? 0.15 : 0.85, clockT: 3 * 3600 + t * 60 });
  const o = { x: E.W / 2 + 10, y: GY, s: V(1.6, 1.7), facing: 1, outfit: TOI, pose: breathe(POSES.sit, t, 1, 5), expr: 'shocked', blink: false, look: [0.8, 0], rim: { color: '#9fe0ff', dir: [1, -0.3], w: 5 }, shadow: false };
  layer(g, cam, 1, (g) => { g.save(); g.translate(o.x - 30, 0); g.scale(-1, 1); FX.chair(g, 0, GY, 1.7, '#141220'); g.restore(); drawFigure(g, o); });
  if (off) {
    g.fillStyle = 'rgba(0,0,0,.94)'; g.fillRect(0, 0, E.W, E.H);
    layer(g, cam, 1, (g) => glowEyes(g, eyesOf(o), 10, '#ffffff'));
    text(g, 'OFF', E.W / 2, E.H * 0.2, { size: 120, color: S().ui.accent, font: FONTS.ui, weight: 900, spacing: 14, glow: 30, glowColor: 'rgba(255,60,40,.7)' });
  } else FX.dust(g, t, { count: 30, color: '#cfe0ff', a: 0.3 });
  dayBadge(g, '48 H', t, -1);
} });

// s12 — "Ce sont des micro-sommeils."  blueprint brain, lobes switch off
registerShot('s12', { draw(g, t) {
  UI.blueprint(g); const gold = S().ui.gold, c = UI.bpStroke();
  const x = E.W / 2, y = E.H * 0.42, r = 330 * (1 + 0.04 * t);
  brain(g, x, y, r);
  LOBES(x, y, r).forEach(([lx, ly], i) => {
    const offAt = 0.25 + i * 0.12, isOff = t > offAt && !(t > offAt + 0.5 && t < offAt + 0.55);
    if (!isOff) { glow(g, lx, ly, 110, gold, 0.6); circle(g, lx, ly, 16, gold); }
    else { circle(g, lx, ly, 14, alpha(c, 0.3)); }
  });
  UI.callout(g, t, { at: [x + r * 0.5, y - r * 0.3], to: [x + r * 0.62, y - r * 1.05], str: 'OFF', start: 0.4, color: S().ui.accent, size: 50 });
  bigNum(g, 'MICRO-SOMMEIL', E.W / 2, E.H * 0.12, 92, t, { start: 0.1, color: gold, spacing: 4 });
} });

// s13 — "Et là... ça devient bizarre."  dutch angle, stretching shadow, glitch
registerShot('s13', { draw(g, t, info) {
  const GY = chambreGround(), z = 1.2 + 0.05 * t;
  const cam = { z, x: 0, y: camY(z, GY - 250, E.H * 0.55), r: -0.03 - 0.07 * ease.inOut(t / info.dur) };
  const { M } = chambre(g, t, cam, { mood: 'night', lampOn: false, bed: false });
  layer(g, cam, 1, (g) => {
    const k = ease.inOut(t / info.dur);
    g.save(); g.globalAlpha = 0.7; g.translate(E.W / 2 + 40, GY); g.transform(1, 0, 0.5 + 0.6 * k, 1, 0, 0); g.scale(1, 1.3 + 0.8 * k);
    drawFigure(g, { x: 0, y: 0, s: 1.75, facing: -1, outfit: { top: 'none' }, pose: POSES.reach, expr: 'neutral', shadow: false, blink: true }); g.restore();
    drawFigure(g, { x: E.W / 2 - 60, y: GY, s: 1.75, facing: 1, outfit: TOI, pose: breathe(POSES.stand, t, 1, 2), expr: 'confused', rim: { color: M.rim, dir: [-0.4, -1], w: 5 } });
  });
  glitch(g, t, 0.6 + prog(t, 0.6, 1.3), 9);
  wash(g, '#7a2aff', 0.25);
} });

// s14 — "Troisième jour. Tu cherches tes mots."
registerShot('s14', { draw(g, t, info) {
  const GY = chambreGround(), z = lerp(1.35, 1.45, ease.inOut(t / info.dur));
  const cam = { z, x: 40, y: camY(z, GY - 200, E.H * 0.6) };
  const { M } = chambre(g, t, cam, { mood: 'night', bed: false, lamp: false });
  const o = { x: E.W / 2 - 40, y: GY, s: V(1.7, 1.8), facing: 1, outfit: TOI, pose: breathe(posesAt(t, [[0, POSES.stand], [0.8, POSES.explain], [1.4, POSES.think]]), t, 1, 6), expr: t > 0.8 ? 'confused' : 'worried', rim: { color: M.rim, dir: [-0.3, -1], w: 5 } };
  layer(g, cam, 1, (g) => {
    drawFigure(g, o);
    const [hx, hy] = headPos(o), k = ease.outBack(prog(t, 0.9, 1.2));
    if (k > 0) { g.save(); g.translate(hx + 190, hy - 170); g.scale(k, k);
      UI.bubble(g, 0, 0, { w: 330, h: 140, dots: false });
      const words = ['LE... EUH...', 'LE TRUC...', '? ? ?']; const w = words[Math.min(2, Math.floor((t - 0.9) / 0.35))];
      text(g, w, 0, -4, { size: 46, color: '#1a1622', font: FONTS.ui, weight: 900 }); g.restore(); }
  });
  FX.dust(g, t, { count: 40, color: '#cfd8ff', a: 0.3 });
  dayBadge(g, 'JOUR 3', t, 0.05);
} });

// s15 — "Tu t'énerves pour rien."
registerShot('s15', { draw(g, t) {
  const [sx, sy] = shake(t, 14 * (1 - prog(t, 0, 0.9)), 10);
  g.save(); g.translate(sx, sy);
  blurLayer(g, 14, (g) => chambre(g, t, { z: 1.6, x: 60, y: 60 }, { mood: 'night', lampOn: false })); veil(g, '#0a0204', 0.45);
  bigFace(g, E.W / 2, E.H * 0.58, V(320, 360) * (1 + 0.05 * t), { outfit: TOI, expr: 'angry', rimColor: '#ff5a3a', rimSide: -1, tilt: 0.04 });
  g.restore();
  for (let i = 0; i < 3; i++) { const ph = (t * 1.4 + i / 3) % 1; text(g, '#!?', E.W / 2 + (i - 1) * 260, E.H * 0.24 - ph * 120, { size: 80, color: S().ui.accent, font: FONTS.title, weight: 900, alpha: Math.sin(ph * Math.PI), glow: 18, glowColor: 'rgba(255,60,40,.7)' }); }
  wash(g, '#ff2010', 0.35);
} });

// s16 — "Quatrième jour : tu vois des choses qui n'existent pas."  shadow creatures on the wall
registerShot('s16', { draw(g, t, info) {
  const GY = chambreGround(), z = lerp(1.15, 1.28, ease.inOut(t / info.dur));
  const cam = { z, x: -30, y: camY(z, GY - 330, E.H * 0.52) };
  const { M } = chambre(g, t, cam, { mood: 'night', lampOn: false });
  layer(g, cam, 0.6, (g) => {   // creatures on the back wall
    const R = rng(4);
    for (let i = 0; i < 4; i++) {
      const x = E.W / 2 - 360 + i * 240 + Math.sin(t * 1.3 + i) * 20, y = GY - 40, s = 1.4 + R() * 1.3, a = clamp(ease.out(prog(t, 0.6 + i * 0.25, 1.2 + i * 0.25))) * (0.85 + 0.15 * Math.sin(t * 7 + i));
      if (a <= 0) continue;
      g.save(); g.globalAlpha = a * 0.9; g.translate(x, y); g.scale(1, 1 + 0.06 * Math.sin(t * 3 + i));
      drawFigure(g, { x: 0, y: 0, s, facing: i % 2 ? -1 : 1, outfit: { top: 'none' }, pose: i % 2 ? POSES.reach : POSES.stand, expr: 'neutral', blink: true, shadow: false });
      g.restore();
      glowEyes(g, [[x - 8 * s, y - 196 * s], [x + 10 * s, y - 196 * s]], 5 * s, '#ff3040', a);
    }
  });
  layer(g, cam, 1, (g) => drawFigure(g, { x: E.W / 2 + 230, y: GY, s: V(1.6, 1.7), facing: -1, outfit: TOI, pose: breathe(posesAt(t, [[0, POSES.stand], [1.2, POSES.handsOnHead]]), t, 1, 8), expr: t > 1.2 ? 'scared' : 'worried', look: [-1, -0.3], rim: { color: M.rim, dir: [-0.6, -1], w: 5 } }));
  FX.fog(g, GY - 260, 320, '#3a2050', 0.3);
  glitch(g, t, 0.35, 13);
  dayBadge(g, 'JOUR 4', t, 0.05, { color: S().ui.accent });
} });
