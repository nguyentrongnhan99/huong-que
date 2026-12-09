import { retrieveSupport } from '@/lib/support-retrieval';

export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  if (typeof input?.question !== 'string' || !input.question.trim() || input.question.length > 240) {
    return Response.json({ error: 'invalid_question' }, { status: 400 });
  }
  return Response.json({ reply: retrieveSupport(input.question, input.locale === 'en' ? 'en' : 'vi') });
}
