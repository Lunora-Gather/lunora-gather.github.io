// Node 24 can import the catalog's type-only TypeScript directly.
import { GAMES_DATA } from '../src/data/games.ts';
import { setTimeout as sleep } from 'node:timers/promises';

async function check(game) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(game.prodUrl, { signal: AbortSignal.timeout(18_000) });
      await response.body?.cancel();
      if (!response.ok) throw new Error(String(response.status));
      if (!response.headers.get('content-type')?.includes('text/html')) throw new Error('Not HTML');
      console.log(game.id, response.status, response.url);
      return;
    } catch (error) {
      if (attempt < 2) await sleep(2000 * (attempt + 1));
      else {
        console.error(game.id, game.prodUrl, error.message, error.cause?.message ?? '');
        process.exitCode = 1;
      }
    }
  }
}

const playable = GAMES_DATA.filter(game => game.status === 'playable');
for (let i = 0; i < playable.length; i += 4) {
  await Promise.all(playable.slice(i, i + 4).map(check));
}
