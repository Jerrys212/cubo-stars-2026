import { STAR4_PATH } from "@/components/ui/Star4";
import { FX } from "./fx-data";

export function Burst({ sparks = false }: { sparks?: boolean }) {
  return (
    <div className="burst">
      {FX.rays.map((b, i) => (
        <div key={`r${i}`} className="rw" style={{ transform: `rotate(${b.angle}deg)` }}>
          <div className="ray" style={{ width: b.width, animationDelay: b.delay }} />
        </div>
      ))}
      {sparks
        ? FX.sparks.map((k, i) => (
            <div key={`s${i}`} className="rw" style={{ transform: `rotate(${k.angle}deg)` }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className={k.far ? "sk far" : "sk"} style={{ animationDelay: k.delay }}>
                <path d={STAR4_PATH} fill="var(--color-spark)" />
              </svg>
            </div>
          ))
        : null}
    </div>
  );
}
