import { serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import { LocaleLink as Link } from '@/components/locale-provider';
import { notFound } from 'next/navigation';
import { getPool } from '@/lib/mysql';

export const dynamic = 'force-dynamic';
export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return {
  title: t('Một ký ức dành cho bạn'),
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
};
}

type MemoryMessage = { candle_name: string; message: string; shared_story: string; voice_id: string | null };

export default async function PersonalMemory({ params }: { params: Promise<{ id: string }> }) {
  const t = await serverText();
  const { id } = await params;
  if (!/^[a-f0-9]{48}$/.test(id)) notFound();
  const [rows] = await getPool().execute('SELECT candle_name,message,shared_story,voice_id FROM memory_messages WHERE id=?', [id]);
  const entry = (rows as MemoryMessage[])[0];
  if (!entry) notFound();

  return (
    <section className="container section">
      <article className="memory-letter">
        <span className="eyebrow-light">{t("Dệt Hương · Thông điệp cá nhân")}</span>
        <h1>{entry.candle_name}</h1>
        {entry.message && <p className="memory-quote">{entry.message}</p>}
        {entry.shared_story && <div><h2>{t("Ký ức được gửi cùng nến")}</h2><p className="preserve-breaks">{entry.shared_story}</p></div>}
        {entry.voice_id && <div><h2>{t("Lời nhắn bằng giọng nói")}</h2><audio controls preload="metadata" src={'/api/voice/' + entry.voice_id} /></div>}
        <Link href="/about" className="text-link">{t("Tìm hiểu về Miên Hương")}</Link>
      </article>
    </section>
  );
}
