import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { verifyOrigin, verifyCloudflare } from '../tools/site.mjs';

const base = 'https://entanglementofages.com/';

function serveSource(t, { root = base, change = () => {} } = {}) {
  const seen = [];
  t.mock.method(console, 'log', () => {}); // Never report simulated responses as live verification.
  t.mock.method(globalThis, 'fetch', async input => {
    const url = new URL(input);
    if (url.protocol === 'http:') return Response.redirect(base, 301);
    const route = url.href.slice(root.length);
    seen.push(route);
    const file = route.endsWith('.css') ? route : route + 'index.html';
    const data = {
      url: url.href,
      body: fs.readFileSync(new URL('../src/' + file, import.meta.url), 'utf8'),
      headers: { 'cf-ray': 'test-ray' },
    };
    change(route, data);
    const response = new Response(data.body, { headers: data.headers });
    Object.defineProperty(response, 'url', { value: data.url });
    return response;
  });
  return seen;
}

test('deployment checks every real route and stylesheet under the Pages project prefix', async t => {
  const root = 'https://ryjen.github.io/entanglement-of-ages-marketing/';
  const seen = serveSource(t, { root });
  await verifyOrigin(root);
  assert.deepEqual(seen, ['', 'books/', 'characters/', 'world/', 'news/', 'about/', 'styles/base.v1.css']);
});

test('the custom domain passes both checks with the published character placeholder', async t => {
  serveSource(t);
  await verifyOrigin(base);
  await verifyCloudflare(base);
});

for (const [problem, mutate, expected] of [
  ['wrong route', data => { data.url = base; }, /unexpected deployed route/],
  ['wrong canonical', data => { data.body = data.body.replace(base + 'characters/', base); }, /canonical URL/],
  ['wrong title', data => { data.body = data.body.replace('<title>Characters', '<title>About'); }, /page title/],
  ['unrelated HTML mentioning the first novel', data => { data.body = '<html>The Fatherless</html>'; }, /canonical URL/],
]) {
  test('rejects ' + problem + ' on the characters route', async t => {
    serveSource(t, { change(route, data) { if (route === 'characters/') mutate(data); } });
    await assert.rejects(verifyOrigin(base), expected);
  });
}

test('a valid site without Cloudflare traversal still fails the edge check', async t => {
  serveSource(t, { change(route, data) { data.headers = {}; } });
  await assert.rejects(verifyCloudflare(base), /cf-ray/);
});
