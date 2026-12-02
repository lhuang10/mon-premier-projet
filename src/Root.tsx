import { Composition } from "remotion";
import { Main3D } from "./Main3D";

export const FPS = 30;
export const DURATION_IN_FRAMES = 8 * FPS; // 8 seconds

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Main3D"
      component={Main3D}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
