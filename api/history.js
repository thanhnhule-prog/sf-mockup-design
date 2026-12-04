// Lịch sử mockup chung cho cả team, lưu trên Vercel Blob (private)
import { put, list, get, del } from '@vercel/blob';
import { checkKey, json, newId, safeId } from './_auth.js';

const PREFIX = 'mockup/rec/';

async function readJson(pathname) {
  const r = await get(pathname, { access: 'private', useCache: false });
  if (!r || r.statusCode !== 200) return null;
  return JSON.parse(await new Response(r.stream).text());
}

export async function GET(request) {
  const a = checkKey(request.headers.get('x-team-key'));
  if (!a.ok) return a.res;
  const blobs = [];
  let cursor;
  do {
    const page = await list({ prefix: PREFIX, cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  const out = [];
  for (let i = 0; i < blobs.length; i += 20) {
    const part = await Promise.all(
      blobs.slice(i, i + 20).map(async (b) => {
        try {
          const rec = await readJson(b.pathname);
          return rec ? { ...rec, id: b.pathname.slice(PREFIX.length, -5) } : null;
        } catch {
          return null;
        }
      })
    );
    out.push(...part.filter(Boolean));
  }
  out.sort((x, y) => String(y.updatedAt || '').localeCompare(String(x.updatedAt || '')));
  return json({ items: out.slice(0, 300) });
}

export async function POST(request) {
  const a = checkKey(request.headers.get('x-team-key'));
  if (!a.ok) return a.res;
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Dữ liệu không hợp lệ.' }, 400);
  }
  const id = safeId(body.id) ? body.id : newId();
  delete body.id;
  await put(PREFIX + id + '.json', JSON.stringify(body), {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
  });
  return json({ id });
}

export async function DELETE(request) {
  const a = checkKey(request.headers.get('x-team-key'));
  if (!a.ok) return a.res;
  const id = new URL(request.url).searchParams.get('id');
  if (!safeId(id)) return json({ error: 'Thiếu mã mockup.' }, 400);
  await del(PREFIX + id + '.json');
  return json({ ok: true });
}
