import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';

const script = fileURLToPath(new URL('./render.mjs', import.meta.url));
const guideTopics = ['clients', 'direct', 'lists', 'strict', 'gateway', 'verify', 'lan'];
const profiles = {
  VPN_AUTO: 'vless://00000000-0000-4000-8000-000000000001@fixture.invalid:443?security=reality&note=<fixture>',
  VPN_CASCADE_SG: 'vless://00000000-0000-4000-8000-000000000002@fixture.invalid:443',
  VPN_THAI: 'vless://00000000-0000-4000-8000-000000000003@fixture.invalid:443',
  VPN_DIRECT_SG: 'vless://00000000-0000-4000-8000-000000000004@fixture.invalid:443',
  VPN_RUSSIA: 'vless://00000000-0000-4000-8000-000000000005@fixture.invalid:443',
  VPN_HYSTERIA: 'hysteria2://fixture@fixture.invalid:443?pinSHA256=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
};

test('Pages build emits the six profiles and public guides without profile values', async t => {
  const cwd = await mkdtemp(join(tmpdir(), 'vpn-pages-test-'));
  t.after(() => rm(cwd, { recursive: true, force: true }));

  execFileSync(process.execPath, [script], {
    cwd,
    env: { ...profiles, GITHUB_RUN_NUMBER: '123', GITHUB_RUN_ATTEMPT: '1' },
    stdio: 'pipe',
  });
  const [page, guide, help] = await Promise.all([
    readFile(join(cwd, '_site/index.html'), 'utf8'),
    readFile(join(cwd, '_site/guide/index.html'), 'utf8'),
    readFile(join(cwd, '_site/help/index.html'), 'utf8'),
  ]);
  const articles = new Map(await Promise.all(guideTopics.map(async topic => [
    topic, await readFile(join(cwd, '_site/guide', topic, 'index.html'), 'utf8'),
  ])));
  const documents = new Map([
    ['/vpn/', page],
    ['/vpn/guide/', guide],
    ['/vpn/help/', help],
    ...[...articles].map(([topic, html]) => ['/vpn/guide/' + topic + '/', html]),
  ]);

  assert.equal([...page.matchAll(/data-profile="/g)].length, 6);
  assert.match(page, /Версия 123\.1/);
  for (const value of Object.values(profiles)) {
    assert.ok(page.includes(value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')));
  }
  assert.doesNotMatch(page, /<fixture>/);
  assert.match(page, /href="guide\//);
  assert.match(guide, /href="\.\.\//);
  assert.match(help, /https:\/\/github\.com\/kostia7alania\/vpn\/discussions/);
  for (const platform of ['windows', 'macos', 'android', 'ios', 'linux']) {
    for (const mode of ['direct', 'strict']) {
      const id = mode + '-' + platform;
      assert.ok(articles.get(mode).includes('id="' + id + '"'));
      assert.ok(guide.includes('"' + id + '":"' + mode + '/#' + id + '"'));
    }
  }
  for (const [path, html] of documents) {
    if (path !== '/vpn/') assert.doesNotMatch(html, /fixture\.invalid/);
    assert.doesNotMatch(html, /__[A-Z_]+__/);
    assert.match(html, /<meta name="color-scheme" content="dark">/);
    for (const [, source] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Script(source);
    for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
      const url = new URL(href, 'https://example.invalid' + path);
      if (url.origin !== 'https://example.invalid') continue;
      const target = documents.get(url.pathname);
      assert.ok(target, path + ' links to a missing page: ' + href);
      if (url.hash) {
        assert.ok(target.includes('id="' + url.hash.slice(1) + '"'), path + ' links to a missing anchor: ' + href);
      }
    }
  }
});

test('Pages build fails before writing HTML if a profile is missing', async t => {
  const cwd = await mkdtemp(join(tmpdir(), 'vpn-pages-test-'));
  t.after(() => rm(cwd, { recursive: true, force: true }));
  const { VPN_HYSTERIA, ...incomplete } = profiles;
  assert.throws(() => execFileSync(process.execPath, [script], {
    cwd, env: incomplete, stdio: 'pipe',
  }), /All six profile secrets must be configured/);
  await assert.rejects(readFile(join(cwd, '_site/index.html')), { code: 'ENOENT' });
  await assert.rejects(readFile(join(cwd, '_site/guide/index.html')), { code: 'ENOENT' });
  await assert.rejects(readFile(join(cwd, '_site/help/index.html')), { code: 'ENOENT' });
});
