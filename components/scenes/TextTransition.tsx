import { GoldText } from "@/components/ui/GoldText";

interface TextTransitionProps {
  text: string;
  fontSize: number;
  maxWidth?: number;
  halo?: boolean;
  ellipsis?: boolean;
}

export function TextTransition({ text, fontSize, maxWidth, halo = false, ellipsis = false }: TextTransitionProps) {
  return (
    <div className="scr">
      {halo ? <div className="halo" /> : null}
      <div className="zoom">
        <GoldText as="h2" hot className={ellipsis ? "tx ellip" : "tx"} style={{ fontSize, maxWidth }}>
          {text}
          {ellipsis ? <span>…</span> : null}
        </GoldText>
      </div>
    </div>
  );
}
