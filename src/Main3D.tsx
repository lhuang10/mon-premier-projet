import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Scene3D } from "./Scene3D";
import { Captions } from "./Captions";

export const Main3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Fade music in/out
  const volume = interpolate(
    frame,
    [0, 20, durationInFrames - 30, durationInFrames],
    [0, 0.6, 0.6, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Scene3D />
      <Captions />
      {/* Replace public/music.wav with your own track (mp3/wav) */}
      <Audio src={staticFile("music.wav")} volume={volume} />
    </AbsoluteFill>
  );
};
