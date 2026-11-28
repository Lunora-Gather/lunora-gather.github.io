import { GAMES_DATA, type Game } from './games';

// Earlier versions saved every default along with the user's overrides.
const previousDefaults: Record<string, string> = {
  'summit-spark': 'http://localhost:3000/summit-spark/',
  'sudoku-game': 'http://localhost:3001',
  crateveil: 'http://localhost:5175',
  LionCityWhispers: 'http://localhost:3000',
  Overlogic: 'http://localhost:3000/'
};

export function readAddressOverrides(saved: unknown, legacy: boolean): Record<string, string> {
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
  const overrides: Record<string, string> = {};
  for (const game of GAMES_DATA) {
    const value = (saved as Record<string, unknown>)[game.id];
    if (typeof value === 'string' && value.trim() && value !== game.devUrl
      && !(legacy && value === previousDefaults[game.id])) {
      overrides[game.id] = value;
    }
  }
  return overrides;
}

export function developmentUrl(game: Game, override = ''): string | null {
  const value = override.trim();
  if (!value) return game.devUrl;
  if (/^\d+$/.test(value)) {
    if (+value < 1 || +value > 65535) return null;
    const url = new URL(game.devUrl);
    url.port = value;
    return url.href;
  }
  if (!/^https?:\/\//i.test(value)) return null;
  try {
    return new URL(value).href;
  } catch {
    return null;
  }
}
