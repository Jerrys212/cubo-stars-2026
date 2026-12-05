"use client";

import Image from "next/image";
import { IMAGES, TEXT } from "@/lib/show-config";
import { useImageStatus } from "./use-image-status";

export function LogoSlot() {
  const { status, onLoad, onError } = useImageStatus();

  return (
    <div className="logo-slot">
      {status !== "missing" ? (
        <Image
          src={IMAGES.logo}
          alt={TEXT.logoAlt}
          fill
          sizes="460px"
          loading="eager"
          onLoad={onLoad}
          onError={onError}
          style={{ opacity: status === "ready" ? 1 : 0 }}
        />
      ) : null}
    </div>
  );
}
