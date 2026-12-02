// sets/hopital.js — a hospital room at night. Cyan heart monitor + moonlit window with blinds; patient in bed.
import { E, V, mood, layer, rr, seg, circle, linGrad, glow, alpha, shade, mix } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { drawFigure, POSES } from '/engine/rig2d.js';
import { PATIENT } from '../cast.js';

export const hopGround = () => E.H * V(0.8, 0.68);
export function ecg(g, x, y, w, h, t, color, speed = 1) {
  g.strokeStyle = color; g.lineWidth = 4; g.lineJoin = 'round'; g.beginPath();
  for (let i = 0; i <= 80; i++) { const u = i / 80, ph = (u * 2 + t * speed) % 1; let v = 0;
    if (ph > 0.42 && ph < 0.46) v = -0.25; else if (ph > 0.46 && ph < 0.5) v = 1; else if (ph > 0.5 && ph < 0.54) v = -0.5; else if (ph > 0.62 && ph < 0.7) v = 0.18 * Math.sin((ph - 0.62) / 0.08 * Math.PI);
    const px = x + u * w, py = y - v * h; i ? g.lineTo(px, py) : g.moveTo(px, py); }
  g.stroke(); glow(g, x + w * 0.5, y, w * 0.6, color, 0.15);
}
export function hopital(g, t, cam, o = {}) {
  const M = mood('interiorCool'), N = mood('night'), GY = hopGround(), CX = E.W / 2;
  layer(g, cam, 0.35, (g) => {
    g.fillStyle = linGrad(g, 0, -E.H, 0, GY, [M.dark, shade(M.wall, -0.3)]); g.fillRect(-E.W * 1.5, -E.H, E.W * 4, GY + E.H + 10);
    const wx = CX - V(140, 220), wy = GY - V(700, 1000), ww = V(420, 440), wh = V(400, 520);
    FX.windowFrame(g, { x: wx, y: wy, w: ww, h: wh, cols: 2, rows: 1, frame: shade(M.wall, -0.6), bar: 10, blinds: 9 }, (g, x, y, w, h) => {
      g.fillStyle = linGrad(g, 0, y, 0, y + h, N.sky); g.fillRect(x, y, w, h); FX.moon(g, x + w * 0.3, y + h * 0.3, 30); FX.stars(g, t, { area: [x, y, w, h * 0.7], count: 25, seed: 7 });
    });
    // monitor on an arm (right)
    const mx = CX + V(330, 250), my = GY - V(520, 620);
    seg(g, [[mx + 80, my + 120], [mx + 80, GY]], 8, shade(M.wall, -0.7));
    FX.screen(g, { x: mx - 10, y: my, w: 190, h: 120, glowC: M.practical, a: 0.35 }, (g, x, y, w, h) => {
      ecg(g, x + 8, y + h * 0.6, w - 16, h * 0.4, t, o.ecgColor || '#59f0b0', o.ecgSpeed ?? 0.9);
      g.fillStyle = o.ecgColor || '#59f0b0'; g.font = '900 22px Nunito'; g.textAlign = 'left'; g.fillText(o.bpm || '♥ 92', x + 10, y + 24);
    });
  });
  FX.godRays(g, CX - V(0, 60), GY - V(560, 760), { count: 8, angle: Math.PI / 2 + 0.3, spread: 0.7, len: 1200, a: 0.04, t, color: M.key });
  layer(g, cam, 0.85, (g) => {
    g.fillStyle = linGrad(g, 0, GY - 6, 0, GY + 700, [shade(M.floor, 0.05), shade(M.dark, -0.3)]); g.fillRect(-E.W * 1.5, GY - 6, E.W * 4, E.H * 2);
    FX.floorLines(g, GY, GY + 700, 'rgba(0,0,0,.25)', 0.07); FX.pool(g, CX, GY + 40, 380, 60, M.key, 0.14);
    // bed with rails
    const bx = CX - V(380, 330), bw = V(620, 560), top = GY - 130, c = shade(M.wall, -0.7);
    g.fillStyle = c; g.fillRect(bx, GY - 80, bw, 20); for (const lx of [bx + 14, bx + bw - 30]) g.fillRect(lx, GY - 80, 14, 80);
    seg(g, [[bx - 10, GY - 260], [bx - 10, GY]], 12, '#b8c0d8'); seg(g, [[bx + bw + 10, GY - 200], [bx + bw + 10, GY]], 12, '#b8c0d8');
    g.fillStyle = shade('#c8d0e8', -0.45); rr(g, bx, top, bw, 54, 16); g.fill();
    rr(g, bx + 10, top - 30, 120, 38, 14); g.fillStyle = '#d0d6ea'; g.fill();
    drawFigure(g, { x: bx + 150, y: top + 100 * 1.35 - 14, s: 1.35, facing: 1, outfit: PATIENT, pose: POSES.lie, rot: -Math.PI / 2, expr: o.expr || 'worried', look: [0, -1], blink: false, rim: { color: M.rim, dir: [0, -1] }, shadow: false });
    g.fillStyle = linGrad(g, 0, top - 10, 0, top + 50, ['#9aa6c8', '#5a6488']); g.beginPath(); g.moveTo(bx + 120, top + 40); g.quadraticCurveTo(bx + 150, top - 18, bx + 220, top - 14); g.lineTo(bx + bw, top - 4); g.lineTo(bx + bw, top + 46); g.closePath(); g.fill();
    seg(g, [[bx + 60, top - 70], [bx + bw - 60, top - 70]], 6, alpha('#b8c0d8', 0.7));
  });
  return { GY, CX, M };
}
