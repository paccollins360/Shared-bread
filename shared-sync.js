(function (root) {
  'use strict';

  function databaseUrl(value) {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password || url.port ||
        url.pathname !== '/' || url.search || url.hash ||
        !/^[a-z0-9-]+\.(?:firebaseio\.com|(?:[a-z0-9-]+\.)?firebasedatabase\.app)$/.test(url.hostname)) {
      throw new Error('Configure a valid Firebase Realtime Database URL.');
    }
    return url.origin;
  }

  function createClient(baseUrl, room, fetchFn) {
    const base = databaseUrl(baseUrl);
    if (!/^[a-f0-9]{32}$/.test(room)) throw new Error('Invalid shared link.');
    const url = `${base}/hubs/${room}.json`;

    async function request(options) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      try {
        return await fetchFn(url, { ...options, signal: controller.signal });
      } finally {
        clearTimeout(timer);
      }
    }

    async function read() {
      const response = await request({
        headers: { 'X-Firebase-ETag': 'true' },
        cache: 'no-store',
      });
      if (!response.ok) throw new Error(`Could not load shared data (${response.status}).`);
      const etag = response.headers.get('ETag');
      if (!etag) throw new Error('The database did not return a version for the shared data.');
      return { data: await response.json(), etag };
    }

    async function write(data, etag) {
      const response = await request({
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'If-Match': etag },
        body: JSON.stringify(data),
      });
      if (response.status === 412) return false;
      if (!response.ok) throw new Error(`Could not save shared data (${response.status}).`);
      return true;
    }

    return { read, write };
  }

  const api = { createClient };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SharedSync = api;
})(typeof window !== 'undefined' ? window : globalThis);
