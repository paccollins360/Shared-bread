const test = require('node:test');
const assert = require('node:assert/strict');
const { createClient } = require('../shared-sync.js');

const base = 'https://example-default-rtdb.us-central1.firebasedatabase.app';
const room = '0123456789abcdef0123456789abcdef';

function fakeDatabase() {
  let data = null;
  let version = 0;
  return async (url, options) => {
    assert.equal(url, `${base}/hubs/${room}.json`);
    const etag = data === null ? 'null_etag' : `"${version}"`;
    if (options.method === 'PUT') {
      if (options.headers['If-Match'] !== etag) return new Response(null, { status: 412 });
      data = JSON.parse(options.body);
      version++;
      return new Response(JSON.stringify(data));
    }
    assert.equal(options.headers['X-Firebase-ETag'], 'true');
    return new Response(JSON.stringify(data), { headers: { ETag: etag } });
  };
}

test('create, load, and reject concurrent updates without overwriting', async () => {
  const fetch = fakeDatabase();
  const first = createClient(base, room, fetch);
  const second = createClient(base, room, fetch);
  assert.equal(await first.write({ balance: 10 }, 'null_etag'), true);
  assert.equal(await second.write({ balance: 20 }, 'null_etag'), false);
  const a = await first.read();
  const b = await second.read();
  assert.equal(await first.write({ balance: 15 }, a.etag), true);
  assert.equal(await second.write({ balance: 20 }, b.etag), false);
  assert.deepEqual((await second.read()).data, { balance: 15 });
});

test('reject invalid database URLs and link identifiers', () => {
  for (const url of ['http://example.firebaseio.com', 'https://example.com', `${base}/other`, `${base}?x=1`]) {
    assert.throws(() => createClient(url, room, fetch));
  }
  assert.throws(() => createClient(base, 'not-a-room', fetch));
});

test('surface database errors and missing version headers', async () => {
  const denied = createClient(base, room, async () => new Response(null, { status: 403 }));
  await assert.rejects(denied.read(), /403/);
  await assert.rejects(denied.write({}, '"1"'), /403/);
  const unversioned = createClient(base, room, async () => new Response('{}'));
  await assert.rejects(unversioned.read(), /version/);
});
