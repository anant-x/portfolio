import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../dist/server/index.js';

const origin = 'https://site.test';
const request = path => worker.fetch(new Request(new URL(path, origin)));

async function page(path) {
  const response = await request(path);
  assert.equal(response.status, 200, path);
  return response.text();
}

test('the gallery ships camera controls without opaque project-room panels', async () => {
  const html = await page('/gallery.html');
  assert.match(html, /<body\b[^>]*\bclass="[^"]*\bimmersive-gallery\b/);
  const group = html.match(/<div\b[^>]*class="gallery-view-controls"[^>]*>([\s\S]*?)<\/div>/);
  assert.ok(group, 'camera control group');
  assert.match(group[0], /\brole="group"[^>]*aria-label="Rotate the gallery view"[^>]*\bhidden\b/);
  const buttons = [...group[1].matchAll(/data-view-angle="([^"]+)" aria-pressed="([^"]+)"/g)]
    .map(([, angle, pressed]) => [angle, pressed]);
  assert.deepEqual(buttons, [['left', 'false'], ['center', 'true'], ['right', 'false']]);

  const style = html.match(/href="([^"]*luxe\.css(?:\?[^"]*)?)"/)?.[1];
  assert.ok(style, 'gallery loads its style overrides');
  const css = await page(style);
  assert.doesNotMatch(css, /(?:^|\n)\s*\.project-room\s*\{[^}]*#0c0b0a/i,
    'keep the opaque homepage card styling scoped away from the gallery');
  const roomStyle = css.match(/\.immersive-gallery\s+\.project-room\s*\{([^}]+)\}/)?.[1];
  assert.ok(roomStyle, 'gallery-specific room styling');
  assert.match(roomStyle, /\bbackground:\s*(?:none|transparent)\s*!important/);
  assert.match(roomStyle, /\bbox-shadow:\s*none/);
});

test('the Loupe and audio guide are delivered by the production worker', async () => {
  const expected = new Map([
    ['/', ['prepsetu', 'sports', 'vaultview']],
    ['/gallery.html', ['prepsetu', 'sports', 'vaultview']],
    ['/prepsetu.html', ['prepsetu']],
    ['/sports-arena.html', ['sports']],
    ['/vaultview.html', ['vaultview']],
  ]);
  const scripts = new Set();
  for (const [path, projects] of expected) {
    const html = await page(path);
    const loupe = html.match(/src="([^"]*loupe\.js(?:\?[^"]*)?)"/)?.[1];
    assert.ok(loupe, path + ' is missing The Loupe script');
    scripts.add(loupe);
    for (const project of projects) assert.ok(html.includes('data-loupe="' + project + '"'), path + ': ' + project);
    if (path === '/gallery.html') {
      const audio = html.match(/src="([^"]*gallery\/audio-guide\.js(?:\?[^"]*)?)"/)?.[1];
      assert.ok(audio, 'gallery is missing the audio guide script');
      scripts.add(audio);
    }
  }
  for (const path of scripts) {
    const response = await request(path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get('content-type') ?? '', /javascript/i);
    assert.ok((await response.text()).trim().length > 0, path + ' is empty');
  }
});
