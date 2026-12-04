"use client";

import { useState } from "react";

export type ImageStatus = "loading" | "ready" | "missing";

export function useImageStatus() {
  const [status, setStatus] = useState<ImageStatus>("loading");
  return {
    status,
    onLoad: () => setStatus("ready"),
    onError: () => setStatus("missing"),
  };
}
