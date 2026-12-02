// sets/rue.js — a night street, 1963. Lamp posts with light cones are the key lights, lit facades behind, fog, a street sign.
import { E, V, mood, layer, backdrop, rr, seg, circle, linGrad, glow, alpha, shade, mix } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

export const rueGround = () => E.H * V(0.8, 0.68);
export function rue(g, t, cam, o = {}) {
  const M = mood(o.mood || 'night'), GY = rueGround(), CX = E.W / 2;
  layer(g, cam, 0.12, (g) => {
    backdrop(g, M.sky); FX.stars(g, t, { count: 90, area: [-E.W, 0, E.W * 3, GY - V(500, 800)], seed: 12 });
    FX.moon(g, CX + V(500, 260), GY - V(780, 1250), V(40, 50));
  });
  layer(g, cam, 0.35, (g) => FX.skyline(g, { x: -E.W, y: GY - V(260, 420), w: E.W * 3, minH: 120, maxH: V(380, 560), color: mix(M.sky[0], M.dark, 0.5), windowColor: alpha(M.practical, 0.6), lit: 0.2, seed: 31 }));
  layer(g, cam, 0.6, (g) => {
    for (let i = -3; i <= 3; i++) FX.facade(g, { x: CX + i * 420 - 200, y: GY - V(520, 700) - (i % 2) * 60, w: 400, h: V(520, 700) + (i % 2) * 60, color: shade(M.wall, -0.2 - (i % 2) * 0.1), win: M.practical, dark: shade(M.wall, -0.6), cols: 3, rows: 3, lit: 0.45, seed: 40 + i, door: i % 2 === 0 });
    FX.fog(g, GY - 260, 300, M.fog, 0.35);
  });
  layer(g, cam, 0.9, (g) => {
    g.fillStyle = linGrad(g, 0, GY, 0, GY + 600, [shade(M.road, 0.05), shade(M.dark, -0.3)]); g.fillRect(-E.W * 1.5, GY, E.W * 4, E.H * 2);
    g.fillStyle = shade(M.road, 0.15); g.fillRect(-E.W * 1.5, GY, E.W * 4, 10);
    for (let x = -E.W; x < E.W * 2; x += 220) { g.fillStyle = alpha('#e8dcb0', 0.25); g.fillRect(x, GY + 170, 110, 8); }
    for (const lx of (o.lamps || [CX - V(560, 360), CX + V(420, 330)])) {
      FX.lightCone(g, lx + 37, GY - V(400, 470), { len: V(460, 520), spread: 0.55, color: M.practical, a: 0.2 });
      FX.lampPost(g, lx, GY, V(400, 460), { light: M.practical });
      FX.pool(g, lx + 37, GY + 30, 220, 34, M.practical, 0.35);
    }
  });
  return { GY, CX, M };
}
// street sign on a post (rectangle panel). k = morph to silhouette (0..1)
export function streetSign(g, x, GY, M, h = 300) {
  seg(g, [[x, GY], [x, GY - h]], 10, '#14121c');
  rr(g, x - 70, GY - h - 20, 140, 90, 10); g.fillStyle = shade(M.wall, -0.4); g.fill();
  rr(g, x - 62, GY - h - 12, 124, 74, 8); g.fillStyle = mix('#e8dcb0', M.practical, 0.3); g.fill();
  g.fillStyle = '#14121c'; g.font = '900 34px Nunito'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('STOP', x, GY - h + 18);
}
