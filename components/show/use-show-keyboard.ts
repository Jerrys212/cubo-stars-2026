"use client";

import { useEffect } from "react";
import type { ShowEngine } from "./show-engine";

const ADVANCE_KEYS = new Set([" ", "Spacebar", "ArrowRight"]);

function toggleFullscreen() {
  if (document.fullscreenElement) {
    void document.exitFullscreen();
  } else {
    void document.documentElement.requestFullscreen().catch(() => {});
  }
}

export function useShowKeyboard(engine: ShowEngine) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      if (event.key === "f" || event.key === "F") {
        toggleFullscreen();
        return;
      }

      const isBack = event.key === "ArrowLeft";
      if (!isBack && !ADVANCE_KEYS.has(event.key) && event.code !== "Space") return;

      // Stops a focused button from also firing its own click when Space is released.
      event.preventDefault();
      if (document.activeElement instanceof HTMLButtonElement) document.activeElement.blur();

      if (event.repeat || engine.isKeyboardLocked()) return;
      if (isBack) engine.back();
      else engine.next();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [engine]);
}
