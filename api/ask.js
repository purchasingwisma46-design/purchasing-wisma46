import { generateText } from 'ai';
export async function POST(req) {
  const r = await generateText({ model: process.env.AI_MODEL || 'anthropic/claude-sonnet-4.5', prompt: (await req.text()).slice(0, 100000), maxOutputTokens: 1000 });
  return new Response(r.text);
}
