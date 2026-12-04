import type { CSSProperties } from "react";

export const STAR4_PATH =
  "M12 0C12.9 7.6 16.4 11.1 24 12C16.4 12.9 12.9 16.4 12 24C11.1 16.4 7.6 12.9 0 12C7.6 11.1 11.1 7.6 12 0Z";

interface Star4Props {
  size?: number;
  fill?: string;
  className?: string;
  style?: CSSProperties;
}

export function Star4({ size, fill = "var(--color-star)", className, style }: Star4Props) {
  const sizing = size ? { width: size, height: size } : undefined;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} style={{ ...sizing, ...style }}>
      <path d={STAR4_PATH} fill={fill} />
    </svg>
  );
}
