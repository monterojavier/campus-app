import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));

const seed = () => ({
  colleges: [
    { id: 1, name: 'Northside College', city: 'Sample City' },
    { id: 2, name: 'Riverside Institute', city: 'Sample City' }
  ],
  campuses: [
    { id: 1, collegeId: 1, name: 'Downtown Campus' },
    { id: 2, collegeId: 2, name: 'West Campus' }
  ],
  nextCollege: 3,
  nextCampus: 3
});

function send(res, code, data) {
  res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(JSON.stringify(data));
}

async function bodyJson(req) {
  let text = '';
  for await (const chunk of req) {
    text += chunk;
    if (text.length > 20_000) throw new Error('Payload too large');
  }
  try { return JSON.parse(text || '{}'); } catch { throw new Error('Invalid JSON'); }
}

const nonempty = (value) => typeof value === 'string' && value.trim().length > 0;

export function createApp({advisor=null}={}) {
  const db = seed();
  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      const path = url.pathname;
      if (req.method === 'GET' && (path === '/' || path === '/index.html')) {
        const html = await readFile(join(here, 'public/index.html'));
        res.writeHead(200, {'content-type':'text/html; charset=utf-8'});
        return res.end(html);
      }
      if (req.method === 'GET' && path === '/api/health') return send(res, 200, {ok: true});
      if (req.method === 'GET' && path === '/api/colleges') return send(res, 200, db.colleges);
      if (req.method === 'GET' && path === '/api/campuses') {
        const id = url.searchParams.get('collegeId');
        const list = id ? db.campuses.filter(c => c.collegeId === Number(id)) : db.campuses;
        return send(res, 200, list);
      }
      if (req.method === 'POST' && path === '/api/colleges') {
        const data = await bodyJson(req);
        if (!nonempty(data.name) || !nonempty(data.city)) return send(res, 400, {error:'name and city required'});
        const college = {id:db.nextCollege++, name:data.name.trim(), city:data.city.trim()};
        db.colleges.push(college);
        return send(res, 201, college);
      }
      if (req.method === 'POST' && path === '/api/campuses') {
        const data = await bodyJson(req);
        if (!nonempty(data.name) || !Number.isInteger(data.collegeId)) return send(res, 400, {error:'campus name and integer collegeId required'});
        if (!db.colleges.some(c => c.id === data.collegeId)) return send(res, 404, {error:'college not found'});
        const campus = {id:db.nextCampus++, collegeId:data.collegeId, name:data.name.trim()};
        db.campuses.push(campus);
        return send(res, 201, campus);
      }
      // Later lesson: a bounded AI feature. The student starter does not enable it.
      if (req.method === 'POST' && path === '/api/ai/advisor') {
        if (!advisor) return send(res, 501, {error:'AI advisor not configured in student starter'});
        const data = await bodyJson(req);
        if (!nonempty(data.question) || data.question.length > 500) {
          return send(res, 400, {error:'question must be 1–500 characters'});
        }
        try {
          const output = await advisor(data.question.trim());
          return send(res, 200, output);
        } catch {
          return send(res, 502, {error:'advisor provider failed or returned invalid output'});
        }
      }
      // WORKSHOP: implement GET /:id, PUT /:id, DELETE /:id for colleges.
      // Later: add skills and marketplace features with robust tests.
      return send(res, 404, {error:'route not found'});
    } catch (err) {
      send(res, 400, {error:err.message || 'bad request'});
    }
  });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const port = Number(process.env.PORT || 3000);
  createApp().listen(port, () => console.log(`Classroom app on http://localhost:${port}`));
}
