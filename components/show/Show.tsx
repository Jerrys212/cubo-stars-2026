"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { preload } from "react-dom";
import { Ambience } from "@/components/effects/Ambience";
import { Closing } from "@/components/scenes/Closing";
import { Collage } from "@/components/scenes/Collage";
import { Countdown } from "@/components/scenes/Countdown";
import { Cover } from "@/components/scenes/Cover";
import { Draw } from "@/components/scenes/Draw";
import { LastStar } from "@/components/scenes/LastStar";
import { PhraseSequence } from "@/components/scenes/PhraseSequence";
import { Podium } from "@/components/scenes/Podium";
import { Tease } from "@/components/scenes/Tease";
import { TextTransition } from "@/components/scenes/TextTransition";
import { Welcome } from "@/components/scenes/Welcome";
import { Winner } from "@/components/scenes/Winner";
import { DURATIONS, IMAGES, TEXT, type Place } from "@/lib/show-config";
import { Stage16x9 } from "./Stage16x9";
import { SCENE, ShowEngine, canGoBack, phrasesFor, type Scene, type ShowState } from "./show-engine";
import { useShowKeyboard } from "./use-show-keyboard";

const HOT_SCENES = new Set<Scene>([SCENE.WIN_FIRST, SCENE.DRAW_FIRST, SCENE.SUSPENSE, SCENE.CLOSING]);

function winnerName(state: ShowState, place: Place) {
  return (state.winners[place] ?? TEXT.missingName).toUpperCase();
}

function SceneView({ state, onNext }: { state: ShowState; onNext: () => void }) {
  switch (state.scene) {
    case SCENE.WELCOME:
      return <Welcome onNext={onNext} />;
    case SCENE.INTRO_COUNTDOWN:
      return <Countdown from={DURATIONS.introCountdownFrom} count={state.count} />;
    case SCENE.FINAL_COUNTDOWN:
      return <Countdown from={DURATIONS.finalCountdownFrom} count={state.count} />;
    case SCENE.COVER:
      return <Cover onNext={onNext} />;
    case SCENE.COLLAGE:
      return <Collage onNext={onNext} />;
    case SCENE.INTRO_PHRASES:
      return (
        <PhraseSequence
          phrases={phrasesFor(state.scene)}
          seq={state.seq}
          ready={state.ready}
          holdLast={false}
          readyLabel={TEXT.sequence.introReady}
          message={TEXT.sequence.introMessage}
          onNext={onNext}
        />
      );
    case SCENE.OUTRO_PHRASES:
      return (
        <PhraseSequence
          phrases={phrasesFor(state.scene)}
          seq={state.seq}
          ready={state.ready}
          holdLast
          onNext={onNext}
        />
      );
    case SCENE.DRAW_THIRD:
    case SCENE.DRAW_SECOND:
    case SCENE.DRAW_FIRST:
      return <Draw draw={state.draw} onNext={onNext} />;
    case SCENE.WIN_THIRD:
      return <Winner place={3} name={winnerName(state, 3)} onNext={onNext} />;
    case SCENE.WIN_SECOND:
      return <Winner place={2} name={winnerName(state, 2)} onNext={onNext} />;
    case SCENE.WIN_FIRST:
      return <Winner place={1} name={winnerName(state, 1)} onNext={onNext} />;
    case SCENE.TO_SECOND:
      return <TextTransition text={TEXT.secondPlaceTransition} fontSize={120} maxWidth={1500} />;
    case SCENE.LAST_STAR:
      return <LastStar onNext={onNext} />;
    case SCENE.SUSPENSE:
      return <TextTransition text={TEXT.suspense} fontSize={150} halo ellipsis />;
    case SCENE.PODIUM:
      return (
        <Podium
          names={{ 1: winnerName(state, 1), 2: winnerName(state, 2), 3: winnerName(state, 3) }}
          onNext={onNext}
        />
      );
    case SCENE.TEASE:
      return <Tease step={state.tease} />;
    case SCENE.CLOSING:
      return <Closing />;
  }
}

export function Show() {
  preload(IMAGES.logo, { as: "image" });
  const [engine] = useState(() => new ShowEngine());
  const state = useSyncExternalStore(engine.subscribe, engine.getSnapshot, engine.getSnapshot);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    engine.start();
    rootRef.current?.focus({ preventScroll: true });
    return () => engine.dispose();
  }, [engine]);

  useShowKeyboard(engine);

  const onNext = useCallback(() => {
    engine.next();
    rootRef.current?.focus({ preventScroll: true });
  }, [engine]);

  const onBack = useCallback(() => {
    engine.back();
    rootRef.current?.focus({ preventScroll: true });
  }, [engine]);

  const onReset = useCallback(() => {
    engine.reset();
    rootRef.current?.focus({ preventScroll: true });
  }, [engine]);

  return (
    <Stage16x9>
      <main ref={rootRef} className="root" tabIndex={-1} aria-label="CUBO STARS 2026 · THE FINAL SHOW">
        <Ambience hot={HOT_SCENES.has(state.scene)} />
        <div className={state.leaving ? "stage leaving" : "stage"}>
          <SceneView key={state.scene} state={state} onNext={onNext} />
        </div>
        <div className="controls">
          {canGoBack(state) ? (
            <button type="button" className="ctrl" onClick={onBack}>
              {TEXT.back}
            </button>
          ) : null}
          <button type="button" className="ctrl" onClick={onReset}>
            {TEXT.reset}
          </button>
        </div>
      </main>
    </Stage16x9>
  );
}
