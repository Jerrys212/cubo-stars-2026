import { TEXT } from "@/lib/show-config";

interface CountdownProps {
  from: number;
  count: number;
}

export function Countdown({ from, count }: CountdownProps) {
  const numbers = Array.from({ length: from }, (_, i) => from - i);
  return (
    <div className="scr">
      <div className="corner">
        <span className="dot" />
        <span>{TEXT.countdown.corner}</span>
      </div>
      <div className="cdwrap" role="timer" aria-live="off" aria-label={String(count)}>
        {numbers.map((n) => (
          <div key={n} className={n === count ? "cdn on" : "cdn"}>
            <span className="ring" />
            <span className="num gold hotter">{n}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
