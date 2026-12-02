import { createTikTokStyleCaptions } from "@remotion/captions";
import { AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { captions } from "./captions";

const { pages } = createTikTokStyleCaptions({
  captions,
  combineTokensWithinMilliseconds: 1200,
});

export const Captions: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      {pages.map((page, i) => {
        const next = pages[i + 1];
        const from = Math.round((page.startMs / 1000) * fps);
        const end = next ? (next.startMs / 1000) * fps : from + 2 * fps;
        return (
          <Sequence key={i} from={from} durationInFrames={Math.max(1, Math.round(end - from))}>
            <CaptionPage page={page} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

const CaptionPage: React.FC<{
  page: ReturnType<typeof createTikTokStyleCaptions>["pages"][number];
}> = ({ page }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeMs = page.startMs + (frame / fps) * 1000;
  const pop = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 8 });

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 120 }}>
      <div
        style={{
          fontFamily: "Inter, Arial, sans-serif",
          fontSize: 84,
          fontWeight: 900,
          color: "white",
          textShadow: "0 6px 24px rgba(0,0,0,0.6)",
          WebkitTextStroke: "3px black",
          transform: `scale(${0.85 + pop * 0.15})`,
          whiteSpace: "pre",
        }}
      >
        {page.tokens.map((t) => {
          const active = t.fromMs <= timeMs && timeMs < t.toMs;
          return (
            <span key={t.fromMs} style={{ color: active ? "#ffd54f" : "white" }}>
              {t.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
