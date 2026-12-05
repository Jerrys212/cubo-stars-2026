import Image from "next/image";
import { GoldText } from "@/components/ui/GoldText";
import { LogoSlot } from "@/components/ui/LogoSlot";
import { PillButton } from "@/components/ui/PillButton";
import { Star4 } from "@/components/ui/Star4";
import { IMAGES, TEXT } from "@/lib/show-config";

export function Cover({ onNext }: { onNext: () => void }) {
  const t = TEXT.cover;
  return (
    <div className="scr">
      <div className="up" style={{ animationDelay: "0.2s", marginBottom: 54 }}>
        <LogoSlot />
      </div>
      <div className="up" style={{ animationDelay: "0.6s", display: "flex", alignItems: "center", gap: 18 }}>
        <Star4 size={26} className="st" />
        <span className="kick">{t.kicker}</span>
        <Star4 size={26} className="st" />
      </div>
      <div className="zoom" style={{ animationDelay: "1s", marginTop: 22 }}>
        <GoldText as="h1" hot style={{ fontSize: 210, fontWeight: 900, lineHeight: 1, letterSpacing: "-0.01em" }}>
          {t.title}
        </GoldText>
      </div>
      <div className="up" style={{ animationDelay: "1.8s", marginTop: 30 }}>
        <div style={{ fontSize: 44, fontWeight: 400, letterSpacing: "0.7em", color: "var(--color-white)", paddingLeft: "0.7em" }}>
          {t.subtitle}
        </div>
      </div>
      <div className="up" style={{ animationDelay: "2.4s", marginTop: 40 }}>
        <p style={{ fontSize: 28, fontWeight: 400, letterSpacing: "0.12em", lineHeight: 1.6, color: "var(--color-body)" }}>
          {t.tagline}
        </p>
      </div>
      <div className="up" style={{ animationDelay: "3s", marginTop: 64 }}>
        <PillButton breath onClick={onNext}>{t.button}</PillButton>
      </div>
      <div className="up" style={{ position: "absolute", right: 110, bottom: 60, animationDelay: "3.4s" }}>
        <Image className="bob" src={IMAGES.mascot} alt={TEXT.mascotAlt} width={415} height={440} loading="eager" />
      </div>
    </div>
  );
}
