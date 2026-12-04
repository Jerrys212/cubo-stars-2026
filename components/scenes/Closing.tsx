import { GoldText } from "@/components/ui/GoldText";
import { LogoSlot } from "@/components/ui/LogoSlot";
import { TEXT } from "@/lib/show-config";

export function Closing() {
  const t = TEXT.closing;
  return (
    <div className="scr">
      <div className="up" style={{ animationDelay: "0.3s", marginBottom: 40 }}>
        <LogoSlot />
      </div>
      <div className="up" style={{ animationDelay: "0.8s" }}>
        <GoldText as="div" style={{ fontSize: 72, fontWeight: 900, letterSpacing: "0.3em", paddingLeft: "0.3em" }}>{t.brand}</GoldText>
      </div>
      <div className="zoom" style={{ animationDelay: "1.4s" }}>
        <GoldText as="div" hot className="big2027">{t.year}</GoldText>
      </div>
      <div className="up" style={{ animationDelay: "2.6s", marginTop: 24 }}>
        <div className="spaced" style={{ fontSize: 34, color: "var(--color-gold-300)", paddingLeft: "0.6em" }}>{t.tagline}</div>
      </div>
    </div>
  );
}
