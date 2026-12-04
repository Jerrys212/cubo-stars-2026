import { FX } from "./fx-data";

export function Confetti({ epic = false }: { epic?: boolean }) {
  const pieces = epic ? FX.confettiEpic : FX.confettiRegular;
  return (
    <div className="layer">
      {pieces.map((c, i) => (
        <div key={i} className="cf" style={{ left: c.left, animationDuration: c.duration, animationDelay: c.delay }}>
          <span style={{ width: c.width, height: c.height, background: c.color, borderRadius: c.radius, animationDuration: c.flip }} />
        </div>
      ))}
    </div>
  );
}
