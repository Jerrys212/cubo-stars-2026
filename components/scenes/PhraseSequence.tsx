import { Burst } from "@/components/effects/Burst";
import { GlitchFlash } from "@/components/effects/GlitchFlash";
import { PillButton } from "@/components/ui/PillButton";
import { RichText } from "@/components/ui/RichText";
import type { Phrase } from "@/lib/show-config";
import type { ReadyStep } from "@/components/show/show-engine";

interface PhraseSequenceProps {
  phrases: readonly Phrase[];
  seq: number;
  ready: ReadyStep;
  holdLast: boolean;
  readyLabel?: string;
  message?: string;
  onNext: () => void;
}

function phraseClass(phrase: Phrase, index: number, seq: number, holdLast: boolean, total: number) {
  const classes = ["ph"];
  if (phrase.fx) classes.push(phrase.fx);
  if (phrase.text.length > 30) classes.push("long");
  const isHeld = holdLast && seq >= total && index === total - 1;
  if (index === seq || isHeld) classes.push("on");
  else if (index < seq) classes.push("off");
  return classes.join(" ");
}

export function PhraseSequence({ phrases, seq, ready, holdLast, readyLabel, message, onNext }: PhraseSequenceProps) {
  const current = seq >= 0 && seq < phrases.length ? phrases[seq] : null;
  const showFlash = current?.fx === "glitch";
  const showBurst = current?.fx === "mega" || current?.fx === "mega2";

  return (
    <div className="scr">
      <div className="phs">
        {phrases.map((phrase, i) => (
          <div key={i} className={phraseClass(phrase, i, seq, holdLast, phrases.length)} aria-hidden={i !== seq}>
            <span className={phrase.gold ? "tx gold" : "tx white"}><RichText text={phrase.text} /></span>
          </div>
        ))}
        {message && ready === 2 ? (
          <div className="msg up"><span className="tx white">{message}</span></div>
        ) : null}
      </div>
      {ready === 1 ? (
        <div className={holdLast ? "up ready-cta" : "up ready-cta center"}>
          {readyLabel ? (
            <PillButton breath size="lg" onClick={onNext}>{readyLabel}</PillButton>
          ) : (
            <PillButton breath size="lg" onClick={onNext} />
          )}
        </div>
      ) : null}
      {showFlash ? <GlitchFlash key={seq} /> : null}
      {showBurst ? <Burst key={seq} sparks /> : null}
    </div>
  );
}
