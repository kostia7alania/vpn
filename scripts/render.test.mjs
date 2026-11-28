import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';

const script = fileURLToPath(new URL('./render.mjs', import.meta.url));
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

  assert.equal([...page.matchAll(/data-profile="/g)].length, 6);
  assert.match(page, /Версия 123\.1/);
  for (const value of Object.values(profiles)) {
    assert.ok(page.includes(value.replaceAll('&', '&amp;').replaceAll('<', '&lt;')));
    assert.ok(!guide.includes(value));
    assert.ok(!help.includes(value));
  }
  assert.doesNotMatch(page, /<fixture>/);
  assert.doesNotMatch(guide, /fixture\.invalid/);
  assert.doesNotMatch(help, /fixture\.invalid/);
  assert.match(page, /href="guide\//);
  assert.match(guide, /href="\.\.\//);
  assert.match(help, /https:\/\/github\.com\/kostia7alania\/vpn\/discussions/);
  for (const [, section] of help.matchAll(/href="\.\.\/guide\/#([a-z-]+)"/g)) {
    assert.ok(guide.includes('id="' + section + '"'));
  }
  for (const platform of ['windows', 'macos', 'android', 'ios', 'linux']) {
    for (const mode of ['direct', 'strict']) {
      assert.ok(guide.includes('id="' + mode + '-' + platform + '"'));
    }
  }
  for (const html of [page, guide, help]) {
    assert.doesNotMatch(html, /__[A-Z_]+__/);
    assert.match(html, /<meta name="color-scheme" content="dark">/);
    for (const [, source] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Script(source);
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
