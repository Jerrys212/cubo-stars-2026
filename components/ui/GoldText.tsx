import type { CSSProperties, ElementType, ReactNode } from "react";

interface GoldTextProps {
  as?: ElementType;
  hot?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function GoldText({ as: Tag = "span", hot = false, className, style, children }: GoldTextProps) {
  const classes = ["gold", hot ? "hotter" : "", className ?? ""].filter(Boolean).join(" ");
  return (
    <Tag className={classes} style={style}>
      {children}
    </Tag>
  );
}
