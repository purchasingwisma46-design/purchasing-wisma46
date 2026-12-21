import { get, put } from '@vercel/blob';
const FILE = 'purchasing.json';
export async function GET() {
  const r = await get(FILE, { access: 'private', useCache: false });
  if (!r) return Response.json({ data: null, tag: null });
  return Response.json({ data: await new Response(r.stream).json(), tag: r.blob.etag });
}
export async function PUT(req) {
  const { data, tag } = await req.json();
  if (!Array.isArray(data?.pr) || !Array.isArray(data?.po)) return new Response(null, { status: 400 });
  try {
    const r = await put(FILE, JSON.stringify(data), { access: 'private', contentType: 'application/json', ...(tag ? { allowOverwrite: true, ifMatch: tag } : {}) });
    return Response.json({ tag: r.etag });
  } catch (e) {
    if (/precondition|already exists/i.test(e.message)) return new Response(null, { status: 409 });
    throw e;
  }
}
