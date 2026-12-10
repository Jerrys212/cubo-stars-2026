type Random = () => number;

export function pickRandom<T>(list: readonly T[], random: Random = Math.random): T {
  return list[Math.floor(random() * list.length)];
}

export function drawWinner(
  pool: readonly string[],
  forced?: string,
  random: Random = Math.random,
): string {
  if (pool.length === 0) throw new Error("No quedan participantes para el sorteo");
  if (forced && pool.includes(forced)) return forced;
  return pickRandom(pool, random);
}

export function removeWinner(pool: readonly string[], winner: string): string[] {
  return pool.filter((name) => name !== winner);
}

export interface Reel {
  strip: string[];
  winnerIndex: number;
}

export function buildReel(
  pool: readonly string[],
  winner: string,
  length: number,
  random: Random = Math.random,
): Reel {
  const winnerIndex = length - 3;
  const strip: string[] = [];
  let previous: string | null = null;

  for (let i = 0; i < length; i++) {
    let name = pickRandom(pool, random);
    let guard = 0;
    const touchesWinner = () =>
      (i === winnerIndex - 1 || i === winnerIndex + 1) && name === winner;
    while (pool.length > 1 && (name === previous || touchesWinner()) && guard < 20) {
      name = pickRandom(pool, random);
      guard++;
    }
    strip.push(name);
    previous = name;
  }

  strip[winnerIndex] = winner;
  if (pool.length > 1 && strip[winnerIndex + 1] === winner) {
    strip[winnerIndex + 1] = pool.find((name) => name !== winner) ?? winner;
  }

  return { strip, winnerIndex };
}
