import { Burst } from "@/components/effects/Burst";
import { Confetti } from "@/components/effects/Confetti";
import { GoldText } from "@/components/ui/GoldText";
import { PillButton } from "@/components/ui/PillButton";
import { Star4 } from "@/components/ui/Star4";
import { TEXT, type Place } from "@/lib/show-config";

function CrownStars() {
  return (
    <div className="up" style={{ animationDelay: "0.1s", display: "flex", alignItems: "flex-end", gap: 28 }}>
      <Star4 size={54} style={{ filter: "drop-shadow(0 0 18px rgba(255, 214, 130, 0.8))" }} />
      <Star4 size={84} fill="var(--color-spark)" style={{ filter: "drop-shadow(0 0 24px rgba(255, 214, 130, 0.9))" }} />
      <Star4 size={54} style={{ filter: "drop-shadow(0 0 18px rgba(255, 214, 130, 0.8))" }} />
    </div>
  );
}

export function Winner({ place, name, onNext }: { place: Place; name: string; onNext: () => void }) {
  const t = TEXT.winners[place];
  const epic = place === 1;
  const delay = (base: number) => `${(epic ? base + 0.2 : base).toFixed(1)}s`;

  return (
    <div className="scr">
      <div className={epic ? "halo wide" : "halo"} />
      <Confetti epic={epic} />
      <Burst sparks={epic} />
      {epic ? <CrownStars /> : null}
      <div className="up" style={{ animationDelay: epic ? "0.3s" : "0.1s", marginTop: epic ? 26 : 0 }}>
        <GoldText as="div" className={epic ? "wplace first" : "wplace"}>{t.place}</GoldText>
      </div>
      <div className="zoom" style={{ animationDelay: delay(0.5), marginTop: epic ? 22 : 26 }}>
        <GoldText as="h2" hot className={epic ? "wname xl" : "wname"}>{name}</GoldText>
      </div>
      <div className="up" style={{ animationDelay: delay(1.8), marginTop: epic ? 44 : 48 }}>
        <div className="wtag">{t.tag}</div>
      </div>
      <div className="up" style={{ animationDelay: delay(2.4), marginTop: epic ? 24 : 26 }}>
        <p className="wbody">{t.body}</p>
      </div>
      <div className="up" style={{ animationDelay: `${epic ? 3.6 : 3.2}s`, marginTop: epic ? 46 : 54 }}>
        <PillButton onClick={onNext}>{t.button}</PillButton>
      </div>
    </div>
  );
}
