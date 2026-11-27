import { mkdir, writeFile } from 'node:fs/promises';
import site from '../worker/index.js';

const env = {
  ...process.env,
  SITE_VERSION: [process.env.GITHUB_RUN_NUMBER, process.env.GITHUB_RUN_ATTEMPT].join('.'),
  SITE_BUILT_AT: new Date().toISOString(),
};

const page = await site.fetch(new Request('https://example.invalid/'), env);
if (page.status !== 200) throw new Error('All six profile secrets must be configured before building the page.');
const guide = await site.fetch(new Request('https://example.invalid/guide/'), env);
if (guide.status !== 200) throw new Error('Could not build the guide.');

await mkdir('_site/guide', { recursive: true });
await Promise.all([
  writeFile('_site/index.html', await page.text(), { mode: 0o600 }),
  writeFile('_site/guide/index.html', await guide.text(), { mode: 0o600 }),
]);
console.log('Pages built.');
