import { askSupportModel, recentChatMessages, SupportModelError } from '@/lib/support-chat';
import { retrieveSupport } from '@/lib/support-retrieval';

export const maxDuration = 30;

export async function POST(request: Request) {
  const input = await request.json().catch(() => null);
  if (typeof input?.question !== 'string' || !input.question.trim() || input.question.length > 600) {
    return Response.json({ error: 'invalid_question' }, { status: 400 });
  }
  const question = input.question.trim();
  const locale = input.locale === 'en' ? 'en' : 'vi';
  try {
    const reply = await askSupportModel(question, locale, recentChatMessages(input.history));
    return Response.json({ reply, mode: 'model' });
  } catch (error) {
    const status = error instanceof SupportModelError ? error.status : 'unavailable';
    console.warn('Support model unavailable:', status);
    return Response.json({ reply: retrieveSupport(question, locale), mode: 'knowledge' }, {
      headers: { 'Server-Timing': `support-model;desc="${status}"` },
    });
  }
}
