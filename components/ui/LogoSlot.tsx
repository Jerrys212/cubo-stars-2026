"use client";

import Image from "next/image";
import { IMAGES, TEXT } from "@/lib/show-config";
import { Star4 } from "./Star4";
import { useImageStatus } from "./use-image-status";

export function LogoSlot() {
  const { status, onLoad, onError } = useImageStatus();

  return (
    <div className={status === "ready" ? "logo-slot ready" : "logo-slot"}>
      {status !== "ready" ? (
        <div className="logo">
          <Star4 size={22} fill="var(--color-label)" />
          <span>{TEXT.logoPlaceholder}</span>
        </div>
      ) : null}
      {status !== "missing" ? (
        <Image
          src={IMAGES.logo}
          alt={TEXT.logoAlt}
          fill
          sizes="460px"
          onLoad={onLoad}
          onError={onError}
          style={{ opacity: status === "ready" ? 1 : 0 }}
        />
      ) : null}
    </div>
  );
}
