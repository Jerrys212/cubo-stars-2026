import { memo } from "react";
import { Star4 } from "@/components/ui/Star4";
import { FX } from "./fx-data";

const BEAMS = [
  { left: "10%", delay: "-2s" },
  { left: "29%", delay: "-7s", duration: "14s" },
  { left: "50%", delay: "-4s", duration: "10s" },
  { left: "71%", delay: "-9s", duration: "13s" },
  { left: "90%", delay: "-1s" },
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
          <div key={b.left} className="bw" style={{ left: b.left }}>
            <div className="beam" style={{ animationDelay: b.delay, animationDuration: b.duration }} />
          </div>
        ))}
      </div>
      <MemoStaticLayers />
    </>
  );
});
