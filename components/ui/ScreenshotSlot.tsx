"use client";

import Image from "next/image";
import { TEXT } from "@/lib/show-config";
import { useImageStatus } from "./use-image-status";

const TICKS = [
  { left: 10, top: 10, borderWidth: "2px 0 0 2px" },
  { right: 10, top: 10, borderWidth: "2px 2px 0 0" },
  { left: 10, bottom: 10, borderWidth: "0 0 2px 2px" },
  { right: 10, bottom: 10, borderWidth: "0 2px 2px 0" },
];

interface ScreenshotSlotProps {
  src: string;
  alt: string;
  showPlay?: boolean;
}

export function ScreenshotSlot({ src, alt, showPlay = false }: ScreenshotSlotProps) {
  const { status, onLoad, onError } = useImageStatus();

  return (
    <div className="shot">
      {status !== "ready" ? (
        <>
          {TICKS.map((tick, i) => (
            <span key={i} className="tick" style={tick} />
          ))}
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--color-label)" aria-hidden="true" style={{ width: 52, height: 52, strokeWidth: 1.4 }}>
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <circle cx="9" cy="10" r="2" />
            <path d="M21 16l-5-5-9 9" />
          </svg>
          <span className="shot-t">{TEXT.collage.placeholder}</span>
        </>
      ) : null}
      {status !== "missing" ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="272px"
          onLoad={onLoad}
          onError={onError}
          style={{ opacity: status === "ready" ? 1 : 0 }}
        />
      ) : null}
      {showPlay ? (
        <div className="play">
          <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 22, height: 22, marginLeft: 3 }}>
            <path d="M7 4l13 8-13 8z" fill="var(--color-ink)" />
          </svg>
        </div>
      ) : null}
    </div>
  );
}
