import { buildReel, drawWinner, removeWinner } from "@/lib/raffle";
import {
  DURATIONS,
  INTRO_PHRASES,
  OUTRO_PHRASES,
  PARTICIPANTS,
  type Phrase,
  type Place,
  WINNERS,
} from "@/lib/show-config";

export const SCENE = {
  WELCOME: 0,
  INTRO_COUNTDOWN: 1,
  COVER: 2,
  COLLAGE: 3,
  INTRO_PHRASES: 4,
  DRAW_THIRD: 5,
  WIN_THIRD: 6,
  TO_SECOND: 7,
  DRAW_SECOND: 8,
  WIN_SECOND: 9,
  LAST_STAR: 10,
  DRAW_FIRST: 11,
  FINAL_COUNTDOWN: 12,
  SUSPENSE: 13,
  WIN_FIRST: 14,
  PODIUM: 15,
  OUTRO_PHRASES: 16,
  TEASE: 17,
  CLOSING: 18,
} as const;

export type Scene = (typeof SCENE)[keyof typeof SCENE];
export type DrawPhase = "idle" | "spin" | "done";
export type ReadyStep = 0 | 1 | 2;
export type TeaseStep = -1 | 0 | 1;

export const REEL_ROW = 126;

export interface DrawState {
  place: Place;
  phase: DrawPhase;
  strip: string[];
  winnerIndex: number;
  offsetY: number;
  transition: string;
  spinSeconds: number;
}

export interface ShowState {
  scene: Scene;
  leaving: boolean;
  count: number;
  seq: number;
  ready: ReadyStep;
  tease: TeaseStep;
  pool: string[];
  winners: Partial<Record<Place, string>>;
  draw: DrawState;
}

const DRAW_SCENES: Partial<Record<Scene, Place>> = {
  [SCENE.DRAW_THIRD]: 3,
  [SCENE.DRAW_SECOND]: 2,
  [SCENE.DRAW_FIRST]: 1,
};

const NEXT_SCENE: Partial<Record<Scene, Scene>> = {
  [SCENE.WELCOME]: SCENE.INTRO_COUNTDOWN,
  [SCENE.COVER]: SCENE.COLLAGE,
  [SCENE.COLLAGE]: SCENE.INTRO_PHRASES,
  [SCENE.WIN_THIRD]: SCENE.TO_SECOND,
  [SCENE.TO_SECOND]: SCENE.DRAW_SECOND,
  [SCENE.WIN_SECOND]: SCENE.LAST_STAR,
  [SCENE.LAST_STAR]: SCENE.DRAW_FIRST,
  [SCENE.SUSPENSE]: SCENE.WIN_FIRST,
  [SCENE.WIN_FIRST]: SCENE.PODIUM,
  [SCENE.PODIUM]: SCENE.OUTRO_PHRASES,
  [SCENE.TEASE]: SCENE.CLOSING,
};

const PREV_SCENE: Partial<Record<Scene, Scene>> = {
  [SCENE.COLLAGE]: SCENE.COVER,
  [SCENE.INTRO_PHRASES]: SCENE.COLLAGE,
  [SCENE.DRAW_THIRD]: SCENE.INTRO_PHRASES,
  [SCENE.DRAW_SECOND]: SCENE.WIN_THIRD,
  [SCENE.LAST_STAR]: SCENE.WIN_SECOND,
  [SCENE.DRAW_FIRST]: SCENE.LAST_STAR,
  [SCENE.PODIUM]: SCENE.WIN_FIRST,
  [SCENE.OUTRO_PHRASES]: SCENE.PODIUM,
  [SCENE.TEASE]: SCENE.OUTRO_PHRASES,
  [SCENE.CLOSING]: SCENE.OUTRO_PHRASES,
};

const ADVANCE_COOLDOWN_MS = 250;

function idleDraw(place: Place): DrawState {
  return { place, phase: "idle", strip: [], winnerIndex: 0, offsetY: 0, transition: "none", spinSeconds: 0 };
}

function createInitialState(): ShowState {
  return {
    scene: SCENE.WELCOME,
    leaving: false,
    count: DURATIONS.introCountdownFrom,
    seq: -1,
    ready: 0,
    tease: -1,
    pool: [...PARTICIPANTS],
    winners: {},
    draw: idleDraw(3),
  };
}

function entryState(scene: Scene): Partial<ShowState> {
  if (scene === SCENE.INTRO_COUNTDOWN) return { count: DURATIONS.introCountdownFrom };
  if (scene === SCENE.FINAL_COUNTDOWN) return { count: DURATIONS.finalCountdownFrom };
  if (isPhraseScene(scene)) return { seq: -1, ready: 0 };
  const place = DRAW_SCENES[scene];
  if (place) return { draw: idleDraw(place) };
  if (scene === SCENE.TEASE) return { tease: -1 };
  return {};
}

export function phrasesFor(scene: Scene): readonly Phrase[] {
  return scene === SCENE.OUTRO_PHRASES ? OUTRO_PHRASES : INTRO_PHRASES;
}

function isPhraseScene(scene: Scene) {
  return scene === SCENE.INTRO_PHRASES || scene === SCENE.OUTRO_PHRASES;
}

function canStepBackInPhrases(state: ShowState) {
  return isPhraseScene(state.scene) && (state.seq > 0 || state.ready > 0);
}

export function canGoBack(state: ShowState) {
  if (state.leaving) return false;
  if (canStepBackInPhrases(state)) return true;
  if (DRAW_SCENES[state.scene] !== undefined && state.draw.phase !== "idle") return false;
  return PREV_SCENE[state.scene] !== undefined;
}

export function isCountdown(scene: Scene) {
  return scene === SCENE.INTRO_COUNTDOWN || scene === SCENE.FINAL_COUNTDOWN;
}

export class ShowEngine {
  private state: ShowState = createInitialState();
  private timers = new Set<ReturnType<typeof setTimeout>>();
  private listeners = new Set<() => void>();
  private phraseTimer: ReturnType<typeof setTimeout> | null = null;
  private lastAdvanceAt = 0;

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = () => this.state;

  start() {
    this.clearTimers();
    this.lastAdvanceAt = 0;
    this.set(createInitialState());
  }

  reset() {
    this.start();
  }

  dispose() {
    this.clearTimers();
  }

  isKeyboardLocked() {
    const { scene, draw } = this.state;
    return isCountdown(scene) || (DRAW_SCENES[scene] !== undefined && draw.phase === "spin");
  }

  next() {
    if (this.isCoolingDown()) return;

    const s = this.state;
    if (s.leaving) return;
    const { scene } = s;

    if (scene === SCENE.INTRO_PHRASES) {
      if (s.ready === 0) return this.skipPhrase();
      if (s.ready === 1) {
        this.set({ ready: 2 });
        this.after(DURATIONS.introReadyToDrawMs, () => this.go(SCENE.DRAW_THIRD));
      }
      return;
    }

    if (scene === SCENE.OUTRO_PHRASES) {
      if (s.ready === 0) return this.skipPhrase();
      return this.go(SCENE.TEASE);
    }

    if (DRAW_SCENES[scene] !== undefined) {
      const { draw } = s;
      if (draw.phase === "idle") return this.startDraw();
      if (draw.phase === "done") this.go(this.afterDraw(draw.place));
      return;
    }

    const target = NEXT_SCENE[scene];
    if (target) this.go(target);
  }

  back() {
    if (this.isCoolingDown()) return;

    const s = this.state;
    if (!canGoBack(s)) return;
    if (canStepBackInPhrases(s)) return this.previousPhrase();
    const target = PREV_SCENE[s.scene];
    if (target !== undefined) this.go(target);
  }

  private isCoolingDown() {
    const now = Date.now();
    if (now - this.lastAdvanceAt < ADVANCE_COOLDOWN_MS) return true;
    this.lastAdvanceAt = now;
    return false;
  }

  private set(patch: Partial<ShowState>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((listener) => listener());
  }

  private setDraw(patch: Partial<DrawState>) {
    this.set({ draw: { ...this.state.draw, ...patch } });
  }

  private after(ms: number, fn: () => void) {
    const id = setTimeout(() => {
      this.timers.delete(id);
      fn();
    }, ms);
    this.timers.add(id);
    return id;
  }

  private clearTimers() {
    this.timers.forEach((id) => clearTimeout(id));
    this.timers.clear();
    this.phraseTimer = null;
  }

  private go(scene: Scene) {
    if (this.state.leaving) return;
    this.clearTimers();
    this.set({ leaving: true });
    this.after(DURATIONS.sceneLeaveMs, () => {
      this.set({ scene, leaving: false, ...entryState(scene) });
      this.enter(scene);
    });
  }

  private enter(scene: Scene) {
    if (isCountdown(scene)) this.tickCountdown();
    if (isPhraseScene(scene)) {
      this.after(DURATIONS.phraseStartDelayMs, () => this.runPhrase(0));
    }
    if (scene === SCENE.TO_SECOND) {
      this.after(DURATIONS.secondPlaceTransitionMs, () => this.go(SCENE.DRAW_SECOND));
    }
    if (scene === SCENE.SUSPENSE) {
      this.after(DURATIONS.suspenseMs, () => this.go(SCENE.WIN_FIRST));
    }
    if (scene === SCENE.TEASE) {
      this.after(DURATIONS.teaseFirstMs, () => this.set({ tease: 0 }));
      this.after(DURATIONS.teaseSecondMs, () => this.set({ tease: 1 }));
      this.after(DURATIONS.teaseEndMs, () => this.go(SCENE.CLOSING));
    }
  }

  private tickCountdown() {
    this.after(DURATIONS.countdownTickMs, () => {
      const count = this.state.count - 1;
      if (count > 0) {
        this.set({ count });
        this.tickCountdown();
        return;
      }
      this.set({ count: 0 });
      this.go(this.state.scene === SCENE.INTRO_COUNTDOWN ? SCENE.COVER : SCENE.SUSPENSE);
    });
  }

  private runPhrase(index: number) {
    const list = phrasesFor(this.state.scene);
    this.set({ seq: index });
    if (index >= list.length) {
      this.set({ ready: 1 });
      return;
    }
    const duration = list[index].durationMs ?? DURATIONS.phraseDefaultMs;
    this.phraseTimer = this.after(duration, () => this.runPhrase(index + 1));
  }

  private skipPhrase() {
    const index = this.state.seq;
    const list = phrasesFor(this.state.scene);
    if (index < 0 || index >= list.length) return;
    if (this.phraseTimer) {
      clearTimeout(this.phraseTimer);
      this.timers.delete(this.phraseTimer);
    }
    this.runPhrase(index + 1);
  }

  private previousPhrase() {
    const list = phrasesFor(this.state.scene);
    const { seq, ready } = this.state;
    let target = ready > 0 || seq >= list.length ? list.length - 1 : seq - 1;
    while (target > 0 && list[target].text === "") target--;
    this.clearTimers();
    this.set({ ready: 0 });
    this.runPhrase(target);
  }

  private afterDraw(place: Place): Scene {
    if (place === 1) return SCENE.FINAL_COUNTDOWN;
    return place === 3 ? SCENE.WIN_THIRD : SCENE.WIN_SECOND;
  }

  private startDraw() {
    const { place } = this.state.draw;
    const pool = this.state.pool;
    const winner = drawWinner(pool, WINNERS[place]);
    const isFirst = place === 1;
    const { strip, winnerIndex } = buildReel(
      pool,
      winner,
      isFirst ? DURATIONS.reelLength.first : DURATIONS.reelLength.regular,
    );
    const spinSeconds = isFirst ? DURATIONS.drawSpinSeconds.first : DURATIONS.drawSpinSeconds.regular;

    this.set({
      draw: { place, phase: "spin", strip, winnerIndex, offsetY: 0, transition: "none", spinSeconds },
    });

    this.after(DURATIONS.drawKickoffMs, () => {
      this.setDraw({
        offsetY: -(winnerIndex - 1) * REEL_ROW,
        transition: `transform ${spinSeconds}s ${DURATIONS.drawEasing}`,
      });
    });

    this.after(spinSeconds * 1000 + DURATIONS.drawSettleMs, () => {
      this.set({
        draw: { ...this.state.draw, phase: "done" },
        winners: { ...this.state.winners, [place]: winner },
        pool: removeWinner(this.state.pool, winner),
      });
      if (!isFirst) this.after(DURATIONS.drawAutoAdvanceMs, () => this.go(this.afterDraw(place)));
    });
  }
}
