'use client';

import { useText } from '@/components/locale-provider';
import { useRef, useState, type FormEvent } from 'react';

export function ContactForm() {
  const t = useText();
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ sent: boolean; text: string }>();
  const pending = useRef(false);
  const attempt = useRef<{ id: string; payload: string } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const payload = JSON.stringify(fields);
    if (attempt.current?.payload !== payload) attempt.current = { id: crypto.randomUUID(), payload };
    pending.current = true;
    setSending(true);
    setFeedback(undefined);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, requestId: attempt.current.id }),
      });
      const result = await response.json();
      if (!response.ok) {
        setFeedback({ sent: false, text: result.error || 'Chưa gửi được câu hỏi. Bạn có thể thử lại.' });
        return;
      }
      form.reset();
      attempt.current = null;
      setFeedback({ sent: true, text: 'Biểu mẫu đã được gửi, Miên Hương đã ghi nhận phản hồi của bạn' });
    } catch {
      setFeedback({ sent: false, text: 'Chưa gửi được câu hỏi. Bạn có thể thử lại.' });
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  return <form id="gui-thac-mac" className="form-stack commerce-panel mh-contact-form" onSubmit={submit} aria-labelledby="contact-form-title">
    <h2 id="contact-form-title">{t("Gửi câu hỏi")}</h2>
    <fieldset disabled={sending}>
      <label>{t("Tên")}<input name="name" autoComplete="name" minLength={2} maxLength={100} required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      <label>{t("Câu hỏi")}<textarea name="question" maxLength={800} required rows={5} /></label>
      <button className="btn" type="submit">{sending ? t("Đang gửi…") : t("Gửi")}</button>
    </fieldset>
    {feedback && <p className="notice" role={feedback.sent ? 'status' : 'alert'}>{feedback.text}</p>}
  </form>;
}
