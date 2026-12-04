import type { ReactNode } from "react";

interface PillButtonProps {
  onClick: () => void;
  breath?: boolean;
  size?: "md" | "lg" | "lg-wide" | "sm";
  disabled?: boolean;
  children: ReactNode;
}

const SIZE_CLASS = { md: "", lg: "pill-lg", "lg-wide": "pill-lg wide", sm: "pill-sm" } as const;

export function PillButton({ onClick, breath = false, size = "md", disabled = false, children }: PillButtonProps) {
  const classes = ["pill", SIZE_CLASS[size], breath ? "breath" : ""].filter(Boolean).join(" ");
  return (
    <button type="button" className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
