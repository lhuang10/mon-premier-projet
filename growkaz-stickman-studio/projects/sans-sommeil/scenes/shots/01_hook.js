// 01_hook.js — s01–s06: the cold open (Randy, 11 days, the shadow, the patient) and the title.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, shake, glow, alpha, text, FONTS } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace, headPos } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { chambre, chambreGround, BED } from '../sets/chambre.js';
import { rue, streetSign } from '../sets/rue.js';
import { hopital } from '../sets/hopital.js';
import { TOI, RANDY } from '../cast.js';
import { topShade, camY, bigNum, dayBadge, glitch, glowEyes, stamp, wash } from './_util.js';

// s01 — "Ce garçon de dix-sept ans est resté éveillé onze jours."
registerShot('s01', { draw(g, t, info) {
  const GY = chambreGround(), z = lerp(1.28, 1.4, ease.inOut(t / info.dur));
  const cam = { z, x: V(0, -40), y: camY(z, GY - 200, E.H * 0.56) };
  const { M } = chambre(g, t, cam, { mood: 'night', lampOn: true });
  const fig = { x: BED().x + V(300, 300), y: GY, s: V(1.6, 1.7), facing: 1, outfit: RANDY, pose: breathe(POSES.sit, t, 1, 4), expr: 'nervous', look: [0.2, 0.1], blink: (t % 2.3) > 2.25, rim: { color: M.rim, dir: [-0.3, -1], w: 5 }, shadow: false };
  layer(g, cam, 1, (g) => drawFigure(g, fig));
  FX.dust(g, t, { count: 50, color: '#cfd8ff', a: 0.35 });
  // day counter 1 -> 11 as he "stays awake eleven days"
  const n = Math.max(1, Math.min(11, 1 + Math.floor(ease.inOut(prog(t, 0.3, 2.3)) * 10)));
  topShade(g);
  text(g, 'JOUR', E.W / 2, E.H * 0.11, { size: 60, color: S().ui.cream, font: FONTS.ui, weight: 900, spacing: 10, alpha: ease.out(prog(t, 0, 0.3)) });
  bigNum(g, String(n), E.W / 2, E.H * 0.2, n >= 11 ? 230 : 190, t, { color: n >= 11 ? S().ui.accent : S().ui.gold });
  UI.readout(g, { label: 'RANDY', value: '17 ANS', x: E.W / 2, y: E.H * 0.3, align: 'center', size: 56, a: ease.out(prog(t, 0.7, 1.0)) });
} });

// s02 — "Onze !"  giant face + giant 11
registerShot('s02', { draw(g, t) {
  const [sx, sy] = shake(t, 16 * (1 - prog(t, 0, 0.6)), 14);
  g.save(); g.translate(sx, sy);
  blurLayer(g, 14, (g) => chambre(g, t, { z: 1.6, x: -60, y: 120 }, { mood: 'night' })); veil(g, '#05060c', 0.4);
  const M = mood('night');
  bigFace(g, E.W / 2, E.H * 0.6, V(300, 340) * (1 + 0.06 * t), { outfit: RANDY, expr: 'shocked', rimColor: M.rim, rimSide: -1, look: [0, -0.2] });
  g.restore();
  bigNum(g, '11', E.W / 2, E.H * 0.2, 340, t, { color: S().ui.accent });
  text(g, 'JOURS', E.W / 2, E.H * 0.31, { size: 78, color: S().ui.cream, font: FONTS.ui, weight: 900, spacing: 12, alpha: ease.out(prog(t, 0.15, 0.35)) });
} });

// s03 — "Et ce que son cerveau lui a fait voir... est terrifiant."  a sign casting a human shadow
registerShot('s03', { draw(g, t, info) {
  const GY = chambreGround(), z = lerp(1.15, 1.32, ease.inOut(t / info.dur));
  const cam = { z, x: 60, y: camY(z, GY - 260, E.H * 0.5) };
  const { M } = rue(g, t, cam, { lamps: [E.W / 2 + 130 - 37 - 200] });
  const sx = E.W / 2 + 130;
  layer(g, cam, 1, (g) => {
    // the creeping shadow on the ground/wall behind the sign: a stretched human silhouette
    const k = ease.inOut(prog(t, 0.2, 1.8));
    g.save(); g.globalAlpha = 0.55 + 0.35 * k; g.translate(sx + 30, GY); g.transform(1, 0, -0.35, 1, 0, 0);
    drawFigure(g, { x: 0, y: 0, s: 1.6 + 0.5 * k, facing: -1, outfit: { top: 'none' }, pose: POSES.stand, expr: 'neutral', blink: true, shadow: false, alpha: 0.9 });
    g.restore();
    streetSign(g, sx, GY, M, V(300, 320));
    if (t > 1.55) { const ss = 1.6 + 0.5 * k, hx = sx + 30 + 0.35 * 208 * ss, hy = GY - 208 * ss; glowEyes(g, [[hx - 4 * ss, hy], [hx - 14 * ss, hy]], 7, '#ff3040', clamp((t - 1.55) * 4)); }
  });
  // Randy's blurred shoulder in the foreground (over-the-shoulder)
  blurLayer(g, 10, (g) => drawFigure(g, { x: E.W * 0.08, y: E.H * 1.05, s: 3.2, facing: 1, outfit: RANDY, pose: POSES.stand, expr: 'scared', rim: { color: M.rim, dir: [1, -0.3] }, shadow: false }));
  FX.fog(g, GY - 200, 300, M.fog, 0.25);
  glitch(g, t, t > 0.3 && t < 0.55 ? 1.4 : (t > 1.6 && t < 1.8 ? 1.8 : 0.25), 5);
  wash(g, '#ff2040', 0.25 * ease.out(prog(t, 1.6, 2.2)));
} });

// s04 — "Mais reste jusqu'à la fin : il existe des gens qui ne peuvent plus jamais dormir."
registerShot('s04', { draw(g, t, info) {
  const GY = chambreGround(), z = lerp(1.22, 1.4, ease.inOut(t / info.dur));
  const cam = { z, x: V(-40, -50), y: camY(z, GY - 130, E.H * 0.55) };
  hopital(g, t, cam, { expr: t > 1.4 ? 'scared' : 'worried', bpm: '♥ 104' });
  FX.dust(g, t, { count: 30, color: '#cfe0ff', a: 0.25 });
  text(g, "RESTE JUSQU'À LA FIN", E.W / 2, E.H * 0.14, { size: 58, color: S().ui.cream, font: FONTS.ui, weight: 900, spacing: 4, alpha: clamp(ease.out(prog(t, 0.05, 0.3)) - prog(t, 1.2, 1.45)), glow: 16, glowColor: 'rgba(255,255,255,.4)' });
  bigNum(g, 'PLUS JAMAIS', E.W / 2, E.H * 0.15, 112, t, { start: 1.45, color: S().ui.accent, spacing: 6 });
  bigNum(g, 'DORMIR', E.W / 2, E.H * 0.23, 96, t, { start: 2.6, color: S().ui.cream, spacing: 10 });
} });

// s05 — TITLE  "Imagine. À partir de ce soir, tu ne dors plus."
registerShot('s05', { draw(g, t, info) {
  const GY = chambreGround(), z = lerp(1.04, 1.13, ease.inOut(t / info.dur));
  const cam = { z, x: -20 * t, y: camY(z, GY - 330, E.H * 0.6) };
  const { M } = chambre(g, t, cam, { mood: 'night', clockT: 23 * 3600 + t * 30 });
  const pose = posesAt(t, [[0, POSES.sit], [0.9, { ...POSES.sit, head: [10, -182] }]]);
  layer(g, cam, 1, (g) => drawFigure(g, { x: BED().x + 300, y: GY, s: V(1.4, 1.5), facing: 1, outfit: TOI, pose: breathe(pose, t, 1, 2), expr: t > 1.0 ? 'determined' : 'neutral', look: [0.3, -0.4], rim: { color: M.rim, dir: [-0.2, -1], w: 5 }, shadow: false }));
  FX.dust(g, t, { count: 40, color: '#cfd8ff', a: 0.3 });
  topShade(g);
  UI.titleCard(g, t, { lines: ['ET SI TU NE DORMAIS', 'PLUS JAMAIS ?'], dur: info.dur + 0.6, y: E.H * 0.2 });
} });

// s06 — "Jamais."
registerShot('s06', { draw(g, t) {
  blurLayer(g, 14, (g) => chambre(g, t, { z: 1.7, x: 80, y: 60 }, { mood: 'night' })); veil(g, '#05060c', 0.4);
  const M = mood('night');
  bigFace(g, E.W / 2, E.H * 0.6, V(310, 350) * (1 + 0.05 * t), { outfit: TOI, expr: 'determined', rimColor: M.rim, rimSide: -1 });
  stamp(g, 'JAMAIS', E.W / 2, E.H * 0.2, t, 0.05, { size: 120 });
} });
