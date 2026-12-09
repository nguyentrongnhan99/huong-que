'use client';

import { useEffect, useRef, useState } from 'react';
import { LocaleLink as Link, useLocale, useText } from '@/components/locale-provider';
import type { SupportSource } from '@/lib/support-knowledge';
import { Mail, MessageCircle, X } from 'lucide-react';

type Reply = SupportSource & { answer: string; sources?: SupportSource[] };
type Turn = { question: string; reply?: Reply | null; failed?: boolean; limited?: boolean };

const prompts = [
  ['Mua bộ thử Chạm Hương', 'Explore the discovery set'],
  ['Tùy chỉnh nến Dệt Hương', 'Customize a candle'],
  ['Tra cứu đơn hàng', 'Track an order'],
  ['Chăm sóc nến', 'Candle care'],
] as const;

export function SupportWidget() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [turns, setTurns] = useState<Turn[]>([]);
  const [pending, setPending] = useState(false);
  const chat = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const conversation = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const t = useText();

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    const log = conversation.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [turns, open]);

  async function ask(text: string) {
    const value = text.trim();
    if (!value || pending) return;
    setQuestion('');
    setPending(true);
    const history = turns.filter(turn => turn.reply).slice(-3).flatMap(turn => [
      { role: 'user', content: turn.question },
      { role: 'assistant', content: turn.reply?.answer },
    ]);
    setTurns(current => [...current.slice(-9), { question: value }]);
    const complete = (answer: Pick<Turn, 'reply' | 'failed' | 'limited'>) => setTurns(current =>
      [...current.slice(0, -1), { question: value, ...answer }]);
    try {
      const response = await fetch('/api/support/chat', { method: 'POST',
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: value, locale, history }) });
      if (!response.ok) throw new Error('chat request failed');
      const result = await response.json();
      complete({ reply: result.reply, limited: result.mode === 'knowledge' });
    } catch { complete({ failed: true }); }
    finally { setPending(false); }
  }

  return <aside className="feedback-support" aria-label={t('Hỗ trợ nhanh', 'Quick support')} onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      chat.current?.focus();
    }
  }}>
    {open && <section className="feedback-support-panel" id="feedback-support-panel" aria-labelledby="feedback-support-title">
      <h2 id="feedback-support-title">{t('Chatbot Miên Hương', 'Miên Hương Chat')}</h2>
      <p>{t('Hỏi về sản phẩm, thiết kế nến, đơn hàng hoặc chính sách của Miên Hương.',
        'Ask about products, candle design, orders, or Miên Hương policies.')}</p>
      {!turns.length && <div className="feedback-picker">{prompts.map(([vi, en]) =>
        <button type="button" className="option" key={vi} onClick={() => void ask(t(vi, en))}>{t(vi, en)}</button>)}</div>}
      <div className="support-chat-history" ref={conversation} role="log" aria-live="polite">
        {turns.map((turn, index) => <div key={index}>
          <p className="support-chat-question">{turn.question}</p>
          <div className="support-chat-answer">
            {turn.failed ? <p>{t('Chưa kết nối được. Bạn có thể thử lại hoặc liên hệ Miên Hương.', 'Could not connect. Try again or contact Miên Hương.')}</p>
              : turn.reply === undefined ? <p>{t('Đang tìm câu trả lời…', 'Looking for an answer…')}</p>
              : <>
                <p>{turn.reply?.answer ?? (turn.limited
                  ? t('Chatbot đang tạm gián đoạn. Bạn có thể thử lại hoặc xem trang hỗ trợ.', 'Chat is temporarily unavailable. Try again or visit Support.')
                  : t('Miên Hương chưa hỗ trợ câu hỏi này. Bạn có thể xem FAQ hoặc liên hệ để được giải đáp.',
                    'Miên Hương doesn’t have an answer to this question. Check the FAQ or contact us for help.'))}</p>
                {turn.reply ? (turn.reply.sources ?? [turn.reply]).map(source => (
                  <Link className="text-link support-chat-source" key={source.href} href={source.href} onClick={() => setOpen(false)}>
                    {t('Nguồn', 'Source')} · {source.title}
                  </Link>
                )) : <Link className="text-link" href="/support" onClick={() => setOpen(false)}>{t('Trang hỗ trợ', 'Support')}</Link>}
              </>}
          </div>
        </div>)}
      </div>
      <form onSubmit={event => { event.preventDefault(); void ask(question); }}>
        <label>{t('Câu hỏi', 'Question')}<input ref={input} value={question} onChange={event => setQuestion(event.target.value)} maxLength={600} required /></label>
        <button className="btn" type="submit" disabled={pending}>{t('Gửi', 'Send')}</button>
      </form>
    </section>}
    <Link className="feedback-support-button" href="/contact" aria-label={t('Liên hệ', 'Contact')} title={t('Liên hệ', 'Contact')} onClick={() => setOpen(false)}>
      <Mail size={21} strokeWidth={1.6} aria-hidden="true" />
    </Link>
    <button ref={chat} type="button" className="feedback-support-button" aria-label={open ? t('Đóng chatbot', 'Close chat') : t('Chatbot', 'Chat')}
      title={open ? t('Đóng chatbot', 'Close chat') : t('Chatbot', 'Chat')} aria-expanded={open}
      aria-controls={open ? 'feedback-support-panel' : undefined} onClick={() => setOpen(!open)}>
      {open ? <X size={21} strokeWidth={1.6} aria-hidden="true" /> : <MessageCircle size={21} strokeWidth={1.6} aria-hidden="true" />}
    </button>
  </aside>;
}
