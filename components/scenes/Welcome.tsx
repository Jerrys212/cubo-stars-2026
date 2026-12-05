import { GoldText } from "@/components/ui/GoldText";
import { PillButton } from "@/components/ui/PillButton";
import { TEXT } from "@/lib/show-config";

export function Welcome({ onNext }: { onNext: () => void }) {
  return (
    <div className="scr">
      <div className="zoom" style={{ animationDelay: "0.2s" }}>
        <GoldText as="h1" hot style={{ fontSize: 200, fontWeight: 900, lineHeight: 1 }}>{TEXT.welcome.title}</GoldText>
      </div>
      <div className="up" style={{ animationDelay: "1s", marginTop: 90 }}>
        <PillButton breath size="lg" onClick={onNext}>{TEXT.welcome.button}</PillButton>
      </div>
    </div>
  );
}
