"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const WIDTH = 1920;
const HEIGHT = 1080;

function subscribe(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

function getScale() {
  return Math.min(window.innerWidth / WIDTH, window.innerHeight / HEIGHT);
}

function getServerScale() {
  return 0;
}

export function Stage16x9({ children }: { children: ReactNode }) {
  const scale = useSyncExternalStore(subscribe, getScale, getServerScale);
  return (
    <div className="viewport">
      <div
        className="canvas"
        style={{
          transform: `translate(-50%, -50%) scale(${scale})`,
          visibility: scale > 0 ? "visible" : "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
}
