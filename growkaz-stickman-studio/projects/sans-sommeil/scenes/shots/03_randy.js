// 03_randy.js — s17–s21: Randy Gardner, 1963. The sign, the imagined stadium (3D), 264 hours, the record.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, shake, glow, alpha, text, FONTS, rr, circle, seg, poly, backdrop } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, walkPose } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { rue, rueGround, streetSign } from '../sets/rue.js';
import { RANDY } from '../cast.js';
import { topShade, camY, bigNum, dayBadge, stamp, wash, voidBg, glitch } from './_util.js';

const sepia = (g, a = 0.3) => { wash(g, '#c08a3a', a); };

// s17 — "C'est exactement ce qui est arrivé à Randy Gardner, en 1963."
registerShot('s17', { draw(g, t, info) {
  const GY = rueGround(), z = 1.3;
  const x = E.W / 2 - 260 + t * 120;
  const cam = { z, x: x - E.W / 2 - 40, y: camY(z, GY - 220, E.H * 0.56) };
  const { M } = rue(g, t, cam);
  layer(g, cam, 1, (g) => drawFigure(g, { x, y: GY, s: V(1.6, 1.7), facing: 1, outfit: RANDY, pose: walkPose(t * Math.PI * 2 * 0.75), expr: 'sleepy', blink: (t % 1.6) > 1.1, rim: { color: M.rim, dir: [0.4, -1], w: 5 } }));
  FX.fog(g, GY - 120, 240, M.fog, 0.25);
  sepia(g, 0.28);
topShade(g, E.H * 0.36, 0.92); bigNum(g, '1963', E.W / 2, E.H * 0.13, 170, t, { start: 2.6, color: S().ui.gold, spacing: 10 });
  UI.readout(g, { label: 'RANDY GARDNER', value: '17 ANS', x: E.W / 2, y: E.H * 0.24, align: 'center', size: 62, a: ease.out(prog(t, 1.2, 1.5)) });
} });

// s18 — "Il a pris un panneau pour une personne..."  the sign turns into a silhouette
registerShot('s18', { draw(g, t, info) {
  const GY = rueGround(), z = lerp(1.32, 1.45, ease.inOut(t / info.dur));
  const cam = { z, x: 40, y: camY(z, GY - 220, E.H * 0.55) };
  const { M } = rue(g, t, cam, { lamps: [E.W / 2 + 60] });
  const k = ease.inOut(prog(t, 0.45, 1.05)), sx = E.W / 2 + 170;
  layer(g, cam, 1, (g) => {
    g.save(); g.globalAlpha = 1 - k; streetSign(g, sx, GY, M, 300); g.restore();
    if (k > 0) { drawFigure(g, { x: sx, y: GY, s: 1.75, facing: -1, outfit: { top: 'trench', color: '#1a1622', head: 'fedora', headColor: '#1a1622' }, pose: breathe(POSES.stand, t, 1, 7), expr: 'neutral', alpha: k, rim: { color: M.practical, dir: [-0.6, -1], w: 4 } }); }
    FX.rings(g, sx, GY - 200, t - 0.45, { count: 3, r0: 60, r1: 300, speed: 1.4, color: '#ffe7c0', a: 0.4 * k * (1 - prog(t, 1.0, 1.6)) });
    drawFigure(g, { x: E.W / 2 - 250, y: GY, s: 1.65, facing: 1, outfit: RANDY, pose: breathe(posesAt(t, [[0, POSES.stand], [0.9, POSES.point]]), t, 1, 3), expr: t > 0.9 ? 'surprised' : 'sleepy', rim: { color: M.rim, dir: [0.6, -1], w: 5 } });
  });
  sepia(g, 0.28);
topShade(g); if (k > 0.5) UI.callout(g, t, { at: [sx - 10, E.H * 0.42], to: [sx - 140, E.H * 0.2], str: 'UN PANNEAU !', start: 1.05, color: S().ui.gold, size: 52 });
} });

// s19 — 3D "et s'est cru joueur de football américain."  the imagined stadium
registerShot('s19', {
  kind: '3d',
  init(T) {
    const M = mood('night');
    const st = T.stage({ mood: 'night', fov: V(36, 58), fog: [24, 80], keyPos: [6, 14, 8], keyIntensity: 2.4, ambient: 1.2 });
    st.add(T.ground(120, 120, '#1f4a32'));
    for (let i = -6; i <= 6; i++) st.add(T.box(0.12, 0.01, 30, '#e8f0e0', i * 4, 0.01, 0));
    st.add(T.crowd3D({ rows: 10, perRow: 70, width: 56, step: 0.8, rise: 0.55, z0: -16, seed: 3 }));
    const back = T.crowd3D({ rows: 10, perRow: 70, width: 56, step: 0.8, rise: 0.55, z0: -16, seed: 8 }); back.rotation.y = Math.PI; st.add(back);
    for (const [x, z] of [[-24, -20], [24, -20], [-24, 20], [24, 20]]) {
      st.add(T.cyl(0.25, 0.35, 18, '#15121c', x, 9, z));
      const head = T.box(4, 1.6, 0.4, T.basic('#fff7e0'), x, 18.5, z); head.lookAt(0, 0, 0); st.add(head);
      const sh = T.shaft(5, 26, '#fff3d0', 0.07); sh.position.set(x * 0.55, 9, z * 0.55); sh.lookAt(x, 18, z); st.add(sh);
    }
    const randy = T.figure3D({ ...RANDY, top: 'jersey', number: 23 }, { rim: M.rim, pose: POSES.cheer }); st.add(randy);
    return { stage: st, randy };
  },
  draw(s, t, info, T) {
    s.randy.setPose(t % 0.9 < 0.45 ? POSES.cheer : POSES.jump);
    s.randy.position.y = Math.max(0, Math.sin(t * Math.PI / 0.45)) * 0.25;
    T.orbit(s.stage.camera, t, { target: [0, 1.0, 0], radius: V(6, 7.5), height: [1.4, 2.4], from: -0.5, to: 0.5, dur: info.dur });
  },
  overlay(g, t, info) {
    wash(g, '#ff60c0', 0.18 + 0.08 * Math.sin(t * 6));
    glitch(g, t, 0.3, 21);
    text(g, 'DANS SA TÊTE…', E.W / 2, E.H * 0.13, { size: 72, color: S().ui.cream, font: FONTS.ui, weight: 900, spacing: 6, glow: 24, glowColor: 'rgba(255,120,220,.7)', alpha: ease.out(prog(t, 0.2, 0.5)) });
  },
});

// s20 — "Il a tenu deux cent soixante-quatre heures."  counter 0 -> 264
registerShot('s20', { draw(g, t, info) {
  voidBg(g, t, { glow: '#ffb04a', ga: 0.14 });
  UI.dataCard(g, t, { title: 'RANDY GARDNER', subtitle: 'HEURES SANS DORMIR', from: 0, to: 264, decimals: 0, unit: ' H', start: 0.2, dur: 1.3, labels: [[0, '0'], [0.5, '5 JOURS'], [1, '264 H']], total: info.dur + 0.5 });
} });

// s21 — "Un record si dangereux que le Guinness ne l'homologue plus."
registerShot('s21', { draw(g, t, info) {
  const [sx, sy] = shake(t, 12 * prog(t, 1.15, 1.2) * (1 - prog(t, 1.2, 1.7)), 14);
  g.save(); g.translate(sx, sy);
  voidBg(g, t, { glow: '#ffd27a', ga: 0.12 });
  const z = 1 + 0.04 * t, cx = E.W / 2, cy = E.H * 0.42, w = 760, h = 560;
  g.save(); g.translate(cx, cy); g.scale(z, z); g.rotate(-0.03);
  rr(g, -w / 2, -h / 2, w, h, 18); g.fillStyle = '#efe4c8'; g.fill(); g.strokeStyle = '#b8964a'; g.lineWidth = 10; g.stroke();
  rr(g, -w / 2 + 26, -h / 2 + 26, w - 52, h - 52, 10); g.strokeStyle = 'rgba(150,110,40,.6)'; g.lineWidth = 3; g.stroke();
  text(g, 'RECORD DU MONDE', 0, -h / 2 + 100, { size: 60, color: '#5a3e14', font: FONTS.title, weight: 900, spacing: 4 });
  text(g, 'SANS SOMMEIL', 0, -h / 2 + 170, { size: 44, color: '#7a5a24', font: FONTS.ui, weight: 900, spacing: 6 });
  text(g, '264 H', 0, 20, { size: 150, color: '#3a2810', font: FONTS.ui, weight: 900 });
  for (let i = -2; i <= 2; i++) { const px = i * 70, py = h / 2 - 90; g.fillStyle = '#c8a24a'; g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr2 = k % 2 ? 10 : 24; g.lineTo(px + Math.cos(a) * rr2, py + Math.sin(a) * rr2); } g.closePath(); g.fill(); }
  g.restore();
  glow(g, cx, cy, 700, '#ffd27a', 0.08);
  stamp(g, 'TROP DANGEREUX', cx, cy + 40, t, 1.15, { size: 84, rot: -0.22 });
  g.restore();
} });
