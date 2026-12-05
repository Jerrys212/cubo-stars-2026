import { memo } from "react";
import { Star4 } from "@/components/ui/Star4";
import { FX } from "./fx-data";

const BEAMS = [
  { side: "left", left: "3%", delay: "-2s" },
  { side: "right", left: "97%", delay: "-3.6s" },
];

function StaticLayers() {
  return (
    <>
      <div className="layer">
        {FX.particles.map((p, i) => (
          <span
            key={i}
            className="pt"
            style={{ left: p.left, width: p.size, height: p.size, animationDuration: p.duration, animationDelay: p.delay, opacity: p.opacity }}
          />
        ))}
        {FX.twinkles.map((t, i) => (
          <Star4 key={i} className="tw" style={{ left: t.left, top: t.top, width: t.size, height: t.size, animationDelay: t.delay }} />
        ))}
      </div>
      <div className="layer vig" />
    </>
  );
}

const MemoStaticLayers = memo(StaticLayers);

export const Ambience = memo(function Ambience({ hot }: { hot: boolean }) {
  return (
    <>
      <div className="layer top-glow" />
      <div className={hot ? "layer beams hot" : "layer beams"}>
        {BEAMS.map((b) => (
          <div key={b.side} className="bw" style={{ left: b.left }}>
            <div className={`beam ${b.side}`} style={{ animationDelay: b.delay }} />
          </div>
        ))}
      </div>
      <MemoStaticLayers />
    </>
  );
});
