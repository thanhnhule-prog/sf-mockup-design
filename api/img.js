// Ảnh thiết kế gốc của mockup (lưu private trên Vercel Blob)
import { put, get } from '@vercel/blob';
import { checkKey, json, newId } from './_auth.js';

const OK_TYPES = { 'image/webp': 'webp', 'image/png': 'png', 'image/jpeg': 'jpg' };

export async function POST(request) {
  const a = checkKey(request.headers.get('x-team-key'));
  if (!a.ok) return a.res;
  const type = (request.headers.get('content-type') || '').split(';')[0];
  const ext = OK_TYPES[type];
  if (!ext) return json({ error: 'Chỉ nhận ảnh PNG, JPG, WebP.' }, 415);
  const buf = await request.arrayBuffer();
  if (!buf.byteLength) return json({ error: 'Ảnh trống.' }, 400);
  const pathname = `mockup/img/${newId()}.${ext}`;
  await put(pathname, buf, { access: 'private', addRandomSuffix: false, contentType: type });
  return json({ id: pathname });
}

export async function GET(request) {
  const u = new URL(request.url);
  const a = checkKey(u.searchParams.get('k'));
  if (!a.ok) return a.res;
  const id = u.searchParams.get('id') || '';
  if (!/^mockup\/img\/[a-z0-9]{6,40}\.(webp|png|jpg)$/.test(id)) return json({ error: 'Mã ảnh không hợp lệ.' }, 400);
  const r = await get(id, { access: 'private' });
  if (!r || r.statusCode !== 200) return json({ error: 'Không tìm thấy ảnh.' }, 404);
  return new Response(r.stream, {
    headers: { 'content-type': r.blob.contentType, 'cache-control': 'private, max-age=31536000, immutable' },
  });
}
