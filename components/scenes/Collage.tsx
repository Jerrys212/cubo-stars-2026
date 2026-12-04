import { GoldText } from "@/components/ui/GoldText";
import { PillButton } from "@/components/ui/PillButton";
import { ScreenshotSlot } from "@/components/ui/ScreenshotSlot";
import { Star4 } from "@/components/ui/Star4";
import { IMAGES, TEXT } from "@/lib/show-config";

const CARD_LAYOUT = [
  { left: 860, top: 80, rotate: -6, bob: "-1s", enter: "0.9s" },
  { left: 1200, top: 52, rotate: 4, bob: "-3s", enter: "1.3s" },
  { left: 1540, top: 104, rotate: -3, bob: "-5s", enter: "1.7s", play: true },
  { left: 900, top: 548, rotate: 5, bob: "-2s", enter: "2.1s", dots: true },
  { left: 1240, top: 520, rotate: -4, bob: "-4s", enter: "2.5s" },
  { left: 1566, top: 566, rotate: 6, bob: "-6s", enter: "2.9s" },
];

export function Collage({ onNext }: { onNext: () => void }) {
  const t = TEXT.collage;
  return (
    <div className="scr collage">
      <div className="collage-copy">
        <div className="up" style={{ animationDelay: "0.2s", display: "flex", alignItems: "center", gap: 14 }}>
          <Star4 size={24} className="st" />
          <span className="kick">{t.kicker}</span>
        </div>
        <div className="up" style={{ animationDelay: "0.5s" }}>
          <GoldText as="h2" style={{ fontSize: 116, fontWeight: 900, lineHeight: 1.02 }}>{t.title}</GoldText>
        </div>
        <div className="up" style={{ animationDelay: "4.2s" }}>
          <PillButton onClick={onNext}>{t.button}</PillButton>
        </div>
      </div>

      {CARD_LAYOUT.map((card, i) => (
        <div key={i} className="cardw" style={{ left: card.left, top: card.top, transform: `rotate(${card.rotate}deg)` }}>
          <div className="bob" style={{ animationDelay: card.bob }}>
            <div className="card" style={{ animationDelay: card.enter }}>
              <div className="chead">
                <div className="av"><Star4 size={14} fill="var(--color-ink)" /></div>
                <div className="hl"><div className="hl1" /><div className="hl2" /></div>
              </div>
              <ScreenshotSlot src={IMAGES.screenshots[i]} alt={t.cards[i]} showPlay={card.play} />
              {card.dots ? (
                <div className="dots"><span className="a" /><span /><span /><span /></div>
              ) : null}
              <div className={card.dots ? "cfoot tight" : "cfoot"}>
                <span className="clab">{t.cards[i]}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
