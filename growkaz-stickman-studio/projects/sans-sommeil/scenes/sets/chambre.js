// sets/chambre.js — the viewer's bedroom. Big window (moon / dawn / sunrise), bed, bedside lamp, wall clock, desk.
// Value structure: walls in shadow, the window + lamp are the bright accents. Figures go in front of the window.
import { E, V, mood, layer, backdrop, rr, seg, circle, linGrad, glow, alpha, shade, mix } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

export const chambreGround = () => E.H * V(0.8, 0.68);
export const BED = () => ({ x: E.W / 2 - V(420, 330), w: V(640, 560) });   // bed spans x .. x+w, mattress top = GY - 118

export function chambre(g, t, cam, o = {}) {
  const M = mood(o.mood || 'night'), GY = chambreGround(), CX = E.W / 2;
  const wall = shade(M.wall, -0.25), wallDark = shade(M.wall, -0.55);
  const dawn = o.mood === 'dusk' || o.mood === 'golden';
  layer(g, cam, 0.35, (g) => {
    g.fillStyle = linGrad(g, 0, -E.H, 0, GY, [shade(M.dark, -0.2), wall, shade(wall, 0.05)]); g.fillRect(-E.W * 1.5, -E.H, E.W * 4, GY + E.H + 10);
    // the big window
    const wx = CX - V(250, 300), wy = GY - V(720, 1080), ww = V(500, 600), wh = V(470, 700);
    glow(g, wx + ww / 2, wy + wh / 2, ww * 1.1, M.key, dawn ? 0.28 : 0.14);
    FX.windowFrame(g, { x: wx, y: wy, w: ww, h: wh, cols: 2, rows: 2, frame: wallDark, bar: 12 }, (g, x, y, w, h) => {
      g.fillStyle = linGrad(g, 0, y, 0, y + h, M.sky); g.fillRect(x, y, w, h);
      if (!dawn) { FX.stars(g, t, { area: [x, y, w, h * 0.6], count: 40, seed: 3 }); FX.moon(g, x + w * 0.7, y + h * 0.24, V(34, 44), '#eef1ff'); }
      else FX.sun(g, x + w * 0.5, y + h * 0.78, V(46, 56), '#fff3dc', M.key, 5);
      FX.skyline(g, { x: x - 20, y: y + h, w: w + 40, minH: h * 0.12, maxH: h * 0.42, color: alpha(wallDark, 0.92), windowColor: alpha(M.practical, 0.8), lit: dawn ? 0.08 : 0.3, seed: 9 });
    });
    g.fillStyle = shade(wallDark, -0.2); g.fillRect(wx - 30, wy + wh + 6, ww + 60, 18);           // sill
    // curtains
    for (const s of [-1, 1]) { const cx = s < 0 ? wx - 70 : wx + ww + 10; g.fillStyle = linGrad(g, cx, 0, cx + 60, 0, [shade(M.wall, -0.45), shade(M.wall, -0.2), shade(M.wall, -0.5)]); g.fillRect(cx, wy - 50, 60, wh + 140); }
    g.fillStyle = wallDark; g.fillRect(wx - 110, wy - 64, ww + 220, 12);
    // wall clock + poster
    FX.clock(g, CX + V(560, 380), GY - V(640, 1000), V(46, 56), o.clockT ?? (23 * 3600 + t * 60), { face: mix('#efe9f2', M.key, 0.15) });
    rr(g, CX - V(720, 470), GY - V(620, 980), V(150, 120), V(200, 170), 6); g.fillStyle = shade(M.wall, -0.4); g.fill();
    g.fillStyle = alpha(M.rim, 0.25); g.fillRect(CX - V(700, 452), GY - V(600, 960), V(110, 84), V(80, 70));
  });
  if (o.godRays !== false) FX.godRays(g, CX, GY - V(560, 860), { count: 9, angle: Math.PI / 2 + 0.25, spread: 0.9, len: V(900, 1300), a: dawn ? 0.08 : 0.045, t, color: M.key });
  layer(g, cam, 0.85, (g) => {
    g.fillStyle = linGrad(g, 0, GY - 6, 0, GY + 700, [shade(M.floor, -0.05), shade(M.dark, -0.3)]); g.fillRect(-E.W * 1.5, GY - 6, E.W * 4, E.H * 2);
    FX.floorLines(g, GY, GY + 700, 'rgba(0,0,0,.25)', 0.07);
    FX.pool(g, CX, GY + 40, V(420, 380), 70, M.key, dawn ? 0.3 : 0.16);
    if (o.desk) {                                                                        // desk + laptop on the right
      const dx = CX + V(250, 170), top = GY - 150;
      g.fillStyle = shade(M.wall, -0.6); g.fillRect(dx - 150, top, 300, 14); g.fillRect(dx - 140, top, 12, 150); g.fillRect(dx + 128, top, 12, 150);
      g.fillStyle = '#0d0f18'; rr(g, dx - 70, top - 92, 130, 88, 6); g.fill(); g.fillRect(dx - 80, top - 6, 150, 8);
      g.fillStyle = alpha('#9fe0ff', o.screenOn ?? 0.8); rr(g, dx - 62, top - 84, 114, 72, 4); g.fill(); glow(g, dx - 5, top - 48, 240, '#9fe0ff', 0.35 * (o.screenOn ?? 0.8));
    }
    if (o.bed !== false) {
      const { x, w } = BED(), top = GY - 118, c = shade(M.wall, -0.65);
      g.fillStyle = c; rr(g, x - 26, GY - 300, 30, 300, 8); g.fill(); g.fillRect(x, GY - 70, w, 64);
      for (const lx of [x + 10, x + w - 24]) g.fillRect(lx, GY - 10, 16, 12);
      g.fillStyle = linGrad(g, 0, top, 0, GY - 66, [shade(M.wall, 0.05), shade(M.wall, -0.3)]); rr(g, x, top, w, 56, 18); g.fill();
      g.fillStyle = alpha(M.rim, 0.25); g.fillRect(x + 20, top, w - 40, 3);
      rr(g, x + 14, top - 34, 120, 40, 16); g.fillStyle = mix('#e8e4f4', M.key, 0.2); g.fill();
      if (o.lamp !== false) {                                                            // bedside table + lamp (left of bed)
        const lx = x - 120; g.fillStyle = c; g.fillRect(lx - 50, GY - 120, 100, 120);
        seg(g, [[lx, GY - 120], [lx, GY - 190]], 6, '#16121c'); g.fillStyle = mix(M.practical, '#ffffff', 0.25); g.beginPath(); g.moveTo(lx - 40, GY - 180); g.lineTo(lx + 40, GY - 180); g.lineTo(lx + 24, GY - 236); g.lineTo(lx - 24, GY - 236); g.closePath(); g.fill();
        if (o.lampOn !== false) { glow(g, lx, GY - 200, 260, M.practical, 0.5); FX.pool(g, lx, GY - 120, 120, 16, M.practical, 0.4); }
      }
    }
  });
  return { GY, CX, M };
}
// a blanket over a lying figure (draw after the figure)
export function blanket(g, x, w, GY, M, k = 1) {
  const top = GY - 150;
  g.fillStyle = linGrad(g, 0, top, 0, top + 60, [shade(M.wall, 0.15), shade(M.wall, -0.25)]);
  g.beginPath(); g.moveTo(x, top + 50); g.quadraticCurveTo(x + w * 0.1, top + 6, x + w * 0.3, top + 10); g.lineTo(x + w, top + 18); g.lineTo(x + w, top + 60); g.lineTo(x, top + 64); g.closePath(); g.fill();
  g.fillStyle = alpha(M.rim, 0.3 * k); g.fillRect(x + w * 0.12, top + 8, w * 0.8, 3);
}
