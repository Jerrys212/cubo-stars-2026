import { GoldText } from "@/components/ui/GoldText";
import { PillButton } from "@/components/ui/PillButton";
import { Star4 } from "@/components/ui/Star4";
import { DURATIONS, TEXT } from "@/lib/show-config";
import type { DrawState } from "@/components/show/show-engine";

const SEAL_STARS = [
  "M60 0C61.5 12.6 67.4 18.5 80 20C67.4 21.5 61.5 27.4 60 40C58.5 27.4 52.6 21.5 40 20C52.6 18.5 58.5 12.6 60 0Z",
  "M20 10C20.7 16.3 23.7 19.3 30 20C23.7 20.7 20.7 23.7 20 30C19.3 23.7 16.3 20.7 10 20C16.3 19.3 19.3 16.3 20 10Z",
  "M100 10C100.7 16.3 103.7 19.3 110 20C103.7 20.7 100.7 23.7 100 30C99.3 23.7 96.3 20.7 90 20C96.3 19.3 99.3 16.3 100 10Z",
];

function buttonLabel(draw: DrawState) {
  const t = TEXT.draw;
  if (draw.phase === "spin") return t.spinning;
  if (draw.phase === "done") return t.found;
  return t.start;
}

export function Draw({ draw, onNext }: { draw: DrawState; onNext: () => void }) {
  const t = TEXT.draw;
  const isFirst = draw.place === 1;
  const sealVisible = isFirst && draw.phase !== "idle";
  const sealDelay = Math.max(0, draw.spinSeconds - DURATIONS.sealLeadSeconds).toFixed(1);
  const sealTransition = draw.phase === "spin" ? `opacity ${DURATIONS.sealFadeSeconds}s ease ${sealDelay}s` : "none";
  const buttonDisabled = draw.phase === "spin" || (draw.phase === "done" && !isFirst);

  return (
    <div className="scr">
      <div className="up" style={{ animationDelay: "0.2s", display: "flex", alignItems: "center", gap: 16 }}>
        <span className="dot" />
        <span className="kick white">{t.kicker}</span>
      </div>
      <div className="zoom" style={{ animationDelay: "0.5s", marginTop: 18 }}>
        <GoldText as="h2" hot style={{ fontSize: 140, fontWeight: 900, lineHeight: 1.05 }}>{t.titles[draw.place]}</GoldText>
      </div>
      <div className="up" style={{ animationDelay: "1s", marginTop: 54, position: "relative" }}>
        <Star4 className="dstar" style={{ left: -130 }} />
        <Star4 className="dstar" style={{ right: -130, animationDelay: "-1.2s" }} />
        <div className={isFirst ? "dbox intense" : "dbox"}>
          <div className="dframe" />
          {draw.phase === "idle" ? (
            <div className="qs"><span className="gold">{t.idle}</span></div>
          ) : (
            <>
              <div className="cline" />
              <div className="reelwin" aria-hidden={isFirst}>
                <div className="reel" style={{ transform: `translateY(${draw.offsetY}px)`, transition: draw.transition }}>
                  {draw.strip.map((name, i) => {
                    const hit = draw.phase === "done" && i === draw.winnerIndex && !isFirst;
                    return (
                      <div key={i} className={hit ? "rname hit" : "rname"}>
                        <span className="rt">{name.toUpperCase()}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
          {isFirst ? (
            <div className="seal" style={{ opacity: sealVisible ? 1 : 0, transition: sealTransition }} aria-hidden={!sealVisible}>
              <svg viewBox="0 0 120 40" aria-hidden="true" style={{ width: 150, height: 50 }}>
                {SEAL_STARS.map((d) => <path key={d} d={d} fill="var(--color-ink)" />)}
              </svg>
              <span className="s1">{t.sealTitle}</span>
            </div>
          ) : null}
        </div>
      </div>
      <div className="up" style={{ animationDelay: "1.4s", marginTop: 60 }}>
        {isFirst && draw.phase === "done" ? (
          <PillButton breath weight="thin" onClick={onNext} />
        ) : (
          <PillButton breath weight="thin" disabled={buttonDisabled} onClick={onNext}>{buttonLabel(draw)}</PillButton>
        )}
      </div>
    </div>
  );
}
