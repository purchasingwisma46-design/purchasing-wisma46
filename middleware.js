export default function middleware(req) {
  const pw = process.env.APP_PASSWORD, h = req.headers.get('authorization') || '';
  try {
    if (pw && h.startsWith('Basic ') && atob(h.slice(6)).split(':').slice(1).join(':') === pw) return;
  } catch {}
  return new Response('Login diperlukan', { status: 401, headers: { 'www-authenticate': 'Basic realm="Purchasing"' } });
}
export const config = { matcher: '/(.*)' };
