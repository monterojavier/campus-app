import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from './server.mjs';

const server = createApp();
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
after(() => server.close());
const base = `http://127.0.0.1:${server.address().port}`;
const json = async (path, options) => {
  const res = await fetch(base + path, options);
  return { status: res.status, body: await res.json() };
};
const post = data => ({ method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify(data) });

test('health endpoint responds', async () => {
  const result = await json('/api/health');
  assert.equal(result.status, 200);
  assert.equal(result.body.ok, true);
});
test('list colleges seeded', async () => {
  const result = await json('/api/colleges');
  assert.ok(Array.isArray(result.body));
  assert.ok(result.body.length >= 2);
});
test('add valid college and retrieve it', async () => {
  const created = await json('/api/colleges',post({name:'Midtown College',city:'Sample City'}));
  assert.equal(created.status, 201);
  assert.equal(created.body.name, 'Midtown College');
  const list = await json('/api/colleges');
  assert.ok(list.body.some(x => x.id === created.body.id));
});
test('reject empty college name', async () => {
  const result = await json('/api/colleges',post({name:'',city:'Sample City'}));
  assert.equal(result.status, 400);
});
test('reject campus with nonexistent parent college', async () => {
  const result = await json('/api/campuses',post({name:'Ghost Campus',collegeId:9999}));
  assert.equal(result.status, 404);
});
