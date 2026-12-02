// 05_fin.js — s30–s32: sleep keeps you alive; question + subscribe end screen.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, glow, alpha, text, FONTS, rr, circle, linGrad } from '/engine/core.js';
import { drawFigure, POSES, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { chambre, chambreGround, BED, blanket } from '../sets/chambre.js';
import { ecg } from '../sets/hopital.js';
import { TOI, RANDY } from '../cast.js';
import { camY, bigNum, zzz, subscribePill, voidBg } from './_util.js';

// s30 — "Alors retiens ça : le sommeil n'est pas du temps perdu."  sunrise, peaceful sleep
registerShot('s30', { draw(g, t, info) {
  const GY = chambreGround(), z = lerp(1.25, 1.36, ease.inOut(t / info.dur));
  const cam = { z, x: -60, y: camY(z, GY - 200, E.H * 0.56) };
  const { M } = chambre(g, t, cam, { mood: 'golden', lampOn: false, clockT: 7 * 3600 + t * 20 });
  const { x, w } = BED(), s = 1.3;
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: x + 130, y: GY - 130 + 100 * s, s, facing: 1, outfit: TOI, pose: POSES.lie, rot: -Math.PI / 2, expr: 'sleepy', blink: true, rim: { color: M.rim, dir: [0, -1] }, shadow: false });
    blanket(g, x + 40, w - 40, GY + 12, M);
    zzz(g, x + 80, GY - 260, t);
  });
  FX.dust(g, t, { count: 50, color: '#ffe2bd', a: 0.4 });
  FX.lensStreak(g, E.W / 2, E.H * 0.3, E.W * 1.4, '#ffe0b0', 0.2);
  bigNum(g, 'PAS DU TEMPS', E.W / 2, E.H * 0.12, 96, t, { start: 1.2, color: S().ui.cream, spacing: 6 });
  bigNum(g, 'PERDU', E.W / 2, E.H * 0.2, 140, t, { start: 1.6, color: S().ui.gold, spacing: 10 });
} });

// s31 — "C'est ce qui te garde en vie."  sleeping face + golden heartbeat
registerShot('s31', { draw(g, t, info) {
  blurLayer(g, 14, (g) => chambre(g, t, { z: 1.6, x: -120, y: 80 }, { mood: 'golden', lampOn: false })); veil(g, '#140a04', 0.35);
  const M = mood('golden');
  bigFace(g, E.W / 2, E.H * 0.5, V(300, 330) * (1 + 0.04 * t), { outfit: TOI, expr: 'sleepy', face: { mouth: 'smile' }, rimColor: M.rim, rimSide: -1, tilt: -0.18 });
  ecg(g, 60, E.H * 0.73, E.W - 120, 90, t, S().ui.gold, 1);
  bigNum(g, 'EN VIE', E.W / 2, E.H * 0.16, 170, t, { start: 0.75, color: S().ui.gold, spacing: 12 });
} });

// s32 — END: "Dis-moi en commentaire combien d'heures tu as dormi cette nuit. Et abonne-toi pour le prochain Et si."
registerShot('s32', { draw(g, t, info) {
  const M = mood('night');
  g.fillStyle = linGrad(g, 0, 0, 0, E.H, ['#0b1028', '#1d1a40', '#3a2340']); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
  glow(g, E.W / 2, E.H * 0.95, E.W * 0.8, '#ff9a5a', 0.25); FX.stars(g, t, { count: 80, area: [0, 0, E.W, E.H * 0.5] }); FX.moon(g, E.W * 0.82, E.H * 0.08, 34);
  const a1 = ease.out(prog(t, 0.15, 0.6));
  text(g, "Combien d'heures", E.W / 2, E.H * 0.17, { size: 84, font: FONTS.serif, weight: 900, italic: true, color: S().ui.cream, alpha: a1, glow: 18, glowColor: 'rgba(255,170,90,.5)' });
  text(g, 'as-tu dormi', E.W / 2, E.H * 0.23, { size: 84, font: FONTS.serif, weight: 900, italic: true, color: S().ui.cream, alpha: a1, glow: 18, glowColor: 'rgba(255,170,90,.5)' });
  text(g, 'cette nuit ?', E.W / 2, E.H * 0.29, { size: 96, font: FONTS.serif, weight: 900, italic: true, color: S().ui.gold, alpha: ease.out(prog(t, 0.4, 0.9)), glow: 22, glowColor: 'rgba(255,190,90,.6)' });
  // comment bubble with answers cycling
  const kb = ease.outBack(prog(t, 0.6, 0.95));
  if (kb > 0) { g.save(); g.translate(E.W / 2, E.H * 0.39); g.scale(kb, kb); UI.bubble(g, 0, 0, { w: 420, h: 120, dots: false });
    const ans = ['8 H ?', '5 H…', '3 H… !'][Math.floor(t / 0.8) % 3];
    text(g, ans, 0, -6, { size: 64, color: '#1a1622', font: FONTS.ui, weight: 900 }); g.restore(); }
  const ks = ease.outBack(prog(t, 2.6, 3.0)); if (ks > 0) subscribePill(g, E.W / 2, E.H * 0.5, ks * 1.15, t > 4.3, t - 4.3);
  const cast = [TOI, RANDY]; cast.forEach((of, i) => { const k = ease.out(prog(t, 0.3 + i * 0.12, 0.8 + i * 0.12)); drawFigure(g, { x: E.W / 2 + (i - 0.5) * 220, y: E.H * 0.73 + (1 - k) * 40, s: 1.25, facing: i ? -1 : 1, outfit: of, pose: i ? POSES.wave : POSES.point, expr: 'smile', alpha: k, rim: { color: '#ffb070', dir: [0, 1] } }); });
  bigNum(g, 'PROCHAIN : ET SI… ?', E.W / 2, E.H * 0.84, 70, t, { start: 3.3, color: S().ui.gold, spacing: 4 });
} });
