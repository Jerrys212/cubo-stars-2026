import { GoldText } from "@/components/ui/GoldText";
import { PillButton } from "@/components/ui/PillButton";
import { Star4 } from "@/components/ui/Star4";
import { TEXT, type Place } from "@/lib/show-config";

interface PodiumProps {
  names: Record<Place, string>;
  onNext: () => void;
}

export function Podium({ names, onNext }: PodiumProps) {
  return (
    <div className="scr" style={{ justifyContent: "flex-start" }}>
      <div className="up" style={{ animationDelay: "0.1s", marginTop: 84 }}>
        <h2 style={{ margin: "0 auto", maxWidth: 1500, fontSize: 56, fontWeight: 900, lineHeight: 1.25 }}>
          <span className="white" style={{ display: "block" }}>{TEXT.podium.titleFirstLine}</span>
          <GoldText style={{ display: "block" }}>{TEXT.podium.titleSecondLine}</GoldText>
        </h2>
      </div>
      <div className="pod">
        <div className="pcol">
          <div className="pname up" style={{ animationDelay: "2.4s" }}>
            <div style={{ display: "flex", gap: 12 }}>
              <Star4 size={34} />
              <Star4 size={34} />
            </div>
            <GoldText className="pn">{names[2]}</GoldText>
          </div>
          <div className="pblock" style={{ height: 380, animationDelay: "1.5s" }}>
            <GoldText className="pnum">2</GoldText>
          </div>
        </div>
        <div className="pcol">
          <div className="pname up" style={{ animationDelay: "3.8s" }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 12 }}>
              <Star4 size={30} />
              <Star4 size={46} fill="var(--color-spark)" style={{ filter: "drop-shadow(0 0 16px rgba(255, 214, 130, 0.8))" }} />
              <Star4 size={30} />
            </div>
            <GoldText hot className="pn" style={{ fontSize: 44 }}>{names[1]}</GoldText>
          </div>
          <div className="pblock first" style={{ height: 520, animationDelay: "2.9s" }}>
            <GoldText hot className="pnum" style={{ fontSize: 240 }}>1</GoldText>
          </div>
        </div>
        <div className="pcol">
          <div className="pname up" style={{ animationDelay: "1.1s" }}>
            <Star4 size={34} />
            <GoldText className="pn">{names[3]}</GoldText>
          </div>
          <div className="pblock" style={{ height: 300, animationDelay: "0.3s" }}>
            <GoldText className="pnum">3</GoldText>
          </div>
        </div>
      </div>
      <div className="up" style={{ position: "absolute", right: 120, top: 230, animationDelay: "5s" }}>
        <PillButton size="sm" onClick={onNext} />
      </div>
    </div>
  );
}
