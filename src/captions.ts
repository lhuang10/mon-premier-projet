import type { Caption } from "@remotion/captions";

// Edit these (times in ms). Later you can generate them automatically
// with @remotion/install-whisper-cpp from a voice-over.
export const captions: Caption[] = [
  { text: "Bienvenue", startMs: 300, endMs: 1100, timestampMs: 300, confidence: 1 },
  { text: " dans", startMs: 1100, endMs: 1500, timestampMs: 1100, confidence: 1 },
  { text: " mon", startMs: 1500, endMs: 1900, timestampMs: 1500, confidence: 1 },
  { text: " premier", startMs: 1900, endMs: 2500, timestampMs: 1900, confidence: 1 },
  { text: " projet", startMs: 2500, endMs: 3200, timestampMs: 2500, confidence: 1 },
  { text: " 3D", startMs: 3200, endMs: 4000, timestampMs: 3200, confidence: 1 },
  { text: " Three.js", startMs: 4400, endMs: 5200, timestampMs: 4400, confidence: 1 },
  { text: " +", startMs: 5200, endMs: 5500, timestampMs: 5200, confidence: 1 },
  { text: " Remotion", startMs: 5500, endMs: 7500, timestampMs: 5500, confidence: 1 },
];
