import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import site from '../worker/index.js';

const env = {
  ...process.env,
  SITE_VERSION: [process.env.GITHUB_RUN_NUMBER, process.env.GITHUB_RUN_ATTEMPT].join('.'),
  SITE_BUILT_AT: new Date().toISOString(),
};

const page = await site.fetch(new Request('https://example.invalid/'), env);
if (page.status !== 200) throw new Error('All six profile secrets must be configured before building the page.');

const files = [['_site/index.html', await page.text()]];
for (const section of ['guide', 'help']) {
  const response = await site.fetch(new Request('https://example.invalid/' + section + '/'), env);
  if (!response.ok) throw new Error('Could not build /' + section + '/.');
  files.push(['_site/' + section + '/index.html', await response.text()]);
}
await Promise.all(files.map(async ([path, html]) => {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, html, { mode: 0o600 });
}));
console.log('Pages built.');
