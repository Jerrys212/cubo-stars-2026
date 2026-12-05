import type { ReactNode } from "react";
import { TEXT } from "@/lib/show-config";

interface PillButtonProps {
  onClick: () => void;
  breath?: boolean;
  size?: "md" | "lg" | "lg-wide" | "sm";
  weight?: "bold" | "thin";
  narrow?: boolean;
  disabled?: boolean;
  children?: ReactNode;
}

const SIZE_CLASS = { md: "", lg: "pill-lg", "lg-wide": "pill-lg wide", sm: "pill-sm" } as const;

export function PillButton({ onClick, breath = false, size = "md", weight = "bold", narrow = false, disabled = false, children }: PillButtonProps) {
  const isArrow = children === undefined;
  const classes = ["pill", SIZE_CLASS[size], breath ? "breath" : "", weight === "thin" ? "thin" : "", isArrow ? "arrow" : "", narrow ? "narrow" : ""]
    .filter(Boolean)
    .join(" ");
  return (
    <button
      type="button"
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={isArrow ? TEXT.nextLabel : undefined}
    >
      {isArrow ? <span aria-hidden="true">{TEXT.next}</span> : children}
    </button>
  );
}
