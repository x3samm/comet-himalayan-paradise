// Run locally: node --test supabase/functions/chp-guest-feedback/moderation.test.mjs
// All requests use an in-memory database; never submit test reviews to production.
import assert from 'node:assert/strict';
import { test } from 'node:test';

let handler;
const validTicket = 'a'.repeat(64);
const rows = [];
const originalFetch = globalThis.fetch;
const originalDeno = globalThis.Deno;

test('consent, staff authorization, publication, unpublication and legacy submissions', async () => {
  globalThis.Deno = {env: {get: key => ({SUPABASE_URL: 'https://test.invalid', SUPABASE_SERVICE_ROLE_KEY: 'test-service', SUPABASE_ANON_KEY: 'test-anon'})[key]}, serve: fn => {handler = fn;}};
  globalThis.fetch = async (input, init = {}) => {
    const url = new URL(input);
    assert.equal(url.hostname, 'test.invalid');
    const body = init.body ? JSON.parse(init.body) : null;
    if (url.pathname.endsWith('/rpc/chp_panel_feed')) return Response.json(body.ticket === validTicket ? {items: []} : null);
    assert.equal(url.pathname, '/rest/v1/chp_guest_feedback');
    assert.equal(init.headers.Authorization, 'Bearer test-service');
    const filters = url.searchParams;
    if (init.method === 'POST') {
      if(rows.some(r => r.request_id === body.request_id)) return new Response(null,{status:409});
      assert.equal(body.published_at, undefined);
      rows.push({...body, published_at:null});
      return new Response(null,{status:201});
    }
    let matched = rows.slice();
    if (filters.has('request_id')) matched = matched.filter(r => `eq.${r.request_id}` === filters.get('request_id'));
    if (filters.get('publication_consent') === 'eq.true') matched = matched.filter(r => r.publication_consent === true);
    if (filters.get('published_at') === 'not.is.null') matched = matched.filter(r => r.published_at !== null);
    if (init.method === 'PATCH') {
      assert.equal(filters.get('publication_consent'), 'eq.true');
      assert.deepEqual(Object.keys(body), ['published_at']);
      matched.forEach(r => {r.published_at = body.published_at;});
    }
    const fields = filters.get('select').split(',');
    return Response.json(matched.map(r => Object.fromEntries(fields.map(k => [k,r[k]]))));
  };
  try {
    await import('./index.ts');
    const invoke = async (route, body, site = 'www.thehimalayancamp.com') => {
      const response = await handler(new Request('https://test.invalid/chp-guest-feedback/' + route, {method:'POST', headers:{'X-CHP-Site':site, 'Content-Type':'application/json'}, body:JSON.stringify(body)}));
      return {status:response.status, body:await response.json()};
    };
    const legacy = {requestId:crypto.randomUUID(), fullName:'Example guest', location:'Example city', message:'Test feedback only'};
    const shared = {...legacy, requestId:crypto.randomUUID(), publicationConsent:true};
    assert.equal((await invoke('submit', legacy)).status,201);
    assert.equal((await invoke('submit', shared)).status,201);
    assert.equal((await invoke('submit', shared)).status,201);
    assert.equal(rows.length,2);
    assert.equal((await invoke('submit',{...shared,publicationConsent:false})).status,409);
    assert.equal((await invoke('submit',{...shared,requestId:crypto.randomUUID(),publicationConsent:'true'})).status,400);
    assert.equal((await invoke('published',{page:1})).body.items.length,0);
    assert.equal((await invoke('moderate',{ticket:'b'.repeat(64),requestId:shared.requestId,publish:true})).status,401);
    assert.equal((await invoke('moderate',{ticket:validTicket,requestId:legacy.requestId,publish:true})).status,404);
    assert.equal((await invoke('staff',{ticket:'b'.repeat(64),page:1})).status,401);
    assert.equal((await invoke('staff',{ticket:validTicket,page:1})).body.items.length,2);
    assert.equal((await invoke('moderate',{ticket:validTicket,requestId:shared.requestId,publish:true})).body.published,true);
    assert.deepEqual((await invoke('published',{page:1})).body.items,[{full_name:shared.fullName, location:shared.location, message:shared.message}]);
    assert.equal((await invoke('published',{page:1},'preview.netlify.app')).status,403);
    assert.equal((await invoke('moderate',{ticket:validTicket,requestId:shared.requestId,publish:false})).body.published,false);
    assert.equal((await invoke('published',{page:1})).body.items.length,0);
    assert.equal(rows.length,2);
  } finally {
    globalThis.fetch = originalFetch;
    globalThis.Deno = originalDeno;
  }
});
