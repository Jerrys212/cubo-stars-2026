import { TEXT } from "@/lib/show-config";
import type { TeaseStep } from "@/components/show/show-engine";

export function Tease({ step }: { step: TeaseStep }) {
  const firstClass = step === 0 ? "ph on" : step === 1 ? "ph off" : "ph";
  const secondClass = step === 1 ? "ph mega2 on" : "ph mega2";
  return (
    <div className="scr">
      <div className="phs">
        <div className={firstClass}><span className="tx white">{TEXT.tease.first}</span></div>
        <div className={secondClass}><span className="tx gold hotter" style={{ fontSize: 150 }}>{TEXT.tease.second}</span></div>
      </div>
    </div>
  );
}
