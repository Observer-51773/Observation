/**
 * Observation shared article archive — Cloudflare Worker + D1
 * Public read/write API intended for a public community archive.
 * Do not use this endpoint to store passwords, private chats, or personal data.
 */
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json; charset=utf-8'
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: corsHeaders });
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });
    const url = new URL(request.url);
    if (url.pathname !== '/store') return json({ error: 'Not found' }, 404);
    if (!env.OBS_DB) return json({ error: 'D1 database binding OBS_DB is missing' }, 500);

    if (request.method === 'GET') {
      const { results } = await env.OBS_DB.prepare(
        'SELECT kind, id, payload, updated_at FROM obs_store WHERE kind IN (\'article\', \'deleted_article\') ORDER BY updated_at DESC LIMIT 5000'
      ).all();
      return json(results || []);
    }

    if (request.method === 'POST') {
      let data;
      try { data = await request.json(); } catch { return json({ error: 'Invalid JSON' }, 400); }
      const kind = String(data.kind || '');
      const id = String(data.id || '');
      if (!['article', 'deleted_article'].includes(kind) || !id || !data.payload) {
        return json({ error: 'Only article records are accepted' }, 400);
      }
      const bodySize = JSON.stringify(data.payload).length;
      if (bodySize > 900000) return json({ error: 'Article is too large (900 KB maximum)' }, 413);
      await env.OBS_DB.prepare(
        'INSERT INTO obs_store (kind, id, payload, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(kind, id) DO UPDATE SET payload=excluded.payload, updated_at=excluded.updated_at'
      ).bind(kind, id, JSON.stringify(data.payload), new Date().toISOString()).run();
      return json({ ok: true });
    }

    if (request.method === 'DELETE') {
      const kind = url.searchParams.get('kind');
      const id = url.searchParams.get('id');
      if (!['article', 'deleted_article'].includes(kind) || !id) return json({ error: 'Invalid delete request' }, 400);
      await env.OBS_DB.prepare('DELETE FROM obs_store WHERE kind = ? AND id = ?').bind(kind, id).run();
      return json({ ok: true });
    }
    return json({ error: 'Method not allowed' }, 405);
  }
};
