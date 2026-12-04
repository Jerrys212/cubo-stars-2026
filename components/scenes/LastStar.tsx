import { GoldText } from "@/components/ui/GoldText";
import { PillButton } from "@/components/ui/PillButton";
import { Star4 } from "@/components/ui/Star4";
import { TEXT } from "@/lib/show-config";

export function LastStar({ onNext }: { onNext: () => void }) {
  return (
    <div className="scr">
      <div className="zoom">
        <Star4
          size={150}
          fill="var(--color-spark)"
          style={{ filter: "drop-shadow(0 0 40px rgba(255, 214, 130, 0.8))", animation: "twinkle 3s ease-in-out infinite" }}
        />
      </div>
      <div className="up" style={{ animationDelay: "0.6s", marginTop: 40 }}>
        <GoldText as="h2" hot style={{ fontSize: 140, fontWeight: 900, lineHeight: 1.05 }}>{TEXT.lastStar.title}</GoldText>
      </div>
      <div className="up" style={{ animationDelay: "1.8s", marginTop: 80 }}>
        <PillButton breath size="lg-wide" onClick={onNext}>{TEXT.lastStar.button}</PillButton>
      </div>
    </div>
  );
}
