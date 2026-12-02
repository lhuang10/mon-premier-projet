// Generates a placeholder ambient track (public/music.wav) so the project
// renders with sound out of the box. Replace it with your own music.
import { writeFileSync } from "node:fs";

const sampleRate = 44100;
const seconds = 8;
const n = sampleRate * seconds;
const data = Buffer.alloc(44 + n * 2);

const chords = [
  [220, 277.18, 329.63],
  [196, 246.94, 293.66],
  [174.61, 220, 261.63],
  [196, 246.94, 329.63],
];

for (let i = 0; i < n; i++) {
  const t = i / sampleRate;
  const chord = chords[Math.floor(t / 2) % chords.length];
  let s = 0;
  for (const f of chord) s += Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(4 * Math.PI * f * t);
  const pulse = 0.6 + 0.4 * Math.sin(2 * Math.PI * 2 * t);
  data.writeInt16LE(Math.round((s / 4) * pulse * 0.5 * 32767), 44 + i * 2);
}

data.write("RIFF", 0);
data.writeUInt32LE(36 + n * 2, 4);
data.write("WAVE", 8);
data.write("fmt ", 12);
data.writeUInt32LE(16, 16);
data.writeUInt16LE(1, 20);
data.writeUInt16LE(1, 22);
data.writeUInt32LE(sampleRate, 24);
data.writeUInt32LE(sampleRate * 2, 28);
data.writeUInt16LE(2, 32);
data.writeUInt16LE(16, 34);
data.write("data", 36);
data.writeUInt32LE(n * 2, 40);

writeFileSync(new URL("../public/music.wav", import.meta.url), data);
console.log("Wrote public/music.wav");
