// Kiểm tra mật khẩu team (biến môi trường TEAM_PASSWORD trên Vercel)
export function checkKey(key) {
  const pw = process.env.TEAM_PASSWORD;
  if (!pw) return { ok: false, res: json({ error: 'Chưa cài TEAM_PASSWORD trên Vercel.' }, 500) };
  if (!key || key !== pw) return { ok: false, res: json({ error: 'Sai mật khẩu team.' }, 401) };
  return { ok: true };
}
export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}
export const newId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
export const safeId = (id) => typeof id === 'string' && /^[a-z0-9]{6,40}$/.test(id);
