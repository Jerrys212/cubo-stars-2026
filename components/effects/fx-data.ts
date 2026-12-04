function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface Particle { left: string; size: string; duration: string; delay: string; opacity: string }
export interface Twinkle { left: string; top: string; size: string; delay: string }
export interface Ray { angle: string; width: string; delay: string }
export interface Spark { angle: string; far: boolean; delay: string }
export interface ConfettiPiece {
  left: string; duration: string; delay: string; width: string; height: string;
  color: string; radius: string; flip: string;
}

const CONFETTI_COLORS = [1, 2, 3, 4, 5, 6].map((n) => `var(--color-confetti-${n})`);
const TWINKLE_SPOTS: [number, number][] = [
  [6, 18], [14, 72], [24, 10], [38, 86], [62, 8], [77, 80], [88, 22], [94, 62], [52, 92], [3, 46],
];

function confetti(count: number, seed: number): ConfettiPiece[] {
  const r = seeded(seed);
  return Array.from({ length: count }, () => {
    const w = 8 + r() * 8;
    const left = `${(r() * 100).toFixed(2)}%`;
    const duration = `${(4.5 + r() * 4).toFixed(2)}s`;
    const delay = `${(r() * 3.5).toFixed(2)}s`;
    const height = `${(r() < 0.3 ? w : 5 + r() * 14).toFixed(0)}px`;
    const color = CONFETTI_COLORS[Math.floor(r() * CONFETTI_COLORS.length)];
    const radius = r() < 0.3 ? "50%" : "2px";
    const flip = `${(0.9 + r() * 1.6).toFixed(2)}s`;
    return { left, duration, delay, width: `${w.toFixed(0)}px`, height, color, radius, flip };
  });
}

function buildAmbient() {
  const r = seeded(2026);
  const particles: Particle[] = Array.from({ length: 70 }, () => {
    const size = `${(2 + r() * 5).toFixed(1)}px`;
    const left = `${(r() * 100).toFixed(2)}%`;
    const duration = `${(12 + r() * 16).toFixed(1)}s`;
    const delay = `-${(r() * 28).toFixed(1)}s`;
    const opacity = (0.35 + r() * 0.65).toFixed(2);
    return { left, size, duration, delay, opacity };
  });
  const twinkles: Twinkle[] = TWINKLE_SPOTS.map(([l, t]) => {
    const size = `${(10 + r() * 16).toFixed(0)}px`;
    const delay = `-${(r() * 3.6).toFixed(2)}s`;
    return { left: `${l}%`, top: `${t}%`, size, delay };
  });
  const rays: Ray[] = Array.from({ length: 30 }, (_, a) => {
    const angle = (a * 12 + r() * 6).toFixed(1);
    const width = `${(60 + r() * 120).toFixed(0)}px`;
    const delay = `${(0.4 + r() * 0.35).toFixed(2)}s`;
    return { angle, width, delay };
  });
  const sparks: Spark[] = Array.from({ length: 20 }, (_, b) => {
    const angle = (b * 18 + r() * 10).toFixed(1);
    const delay = `${(0.45 + r() * 0.4).toFixed(2)}s`;
    return { angle, far: b % 2 === 1, delay };
  });
  return { particles, twinkles, rays, sparks };
}

export const FX = {
  ...buildAmbient(),
  confettiRegular: confetti(60, 11),
  confettiEpic: confetti(130, 77),
};
