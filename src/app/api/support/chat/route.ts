import { retrieveSupport } from '@/lib/support-retrieval';

export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  if (typeof input?.question !== 'string' || !input.question.trim() || input.question.length > 600) {
    return Response.json({ error: 'invalid_question' }, { status: 400 });
  }
  const locale = input.locale === 'en' ? 'en' : 'vi';
  const history = Array.isArray(input.history) ? input.history.slice(-6).flatMap((message: { role?: unknown; content?: unknown } | null) =>
    message?.role === 'user' && typeof message.content === 'string' ? [message.content.slice(0, 600)] : []) : [];
  const reply = await retrieveSupport(input.question.trim(), locale, history);
  return Response.json({ reply, mode: 'knowledge' });
}
