import { serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import { LocaleLink as Link } from '@/components/locale-provider';

export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return {
  title: t('Lời nhắn bằng giọng nói'),
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
};
}

export default async function VoicePage({ params }: { params: Promise<{ id: string }> }) {
  const t = await serverText();
  const { id } = await params;

  return (
    <>
      <header className="mh-page-hero">
        <p className="mh-overline">{t("LỜI NHẮN DÀNH RIÊNG CHO BẠN")}</p>
        <h1>{t("Nghe lời chúc")}</h1>
        <p>{t("Một lời nhắn được gửi cùng cây nến của bạn.")}</p>
      </header>
      <section className="mh-prose mh-section" aria-label={t("Phát lời nhắn")}>
        {/^[a-f0-9]{48}$/.test(id) ? (
          <audio className="mh-voice-player" controls preload="metadata" src={`/api/voice/${id}`}>{t("Trình duyệt này chưa hỗ trợ phát âm thanh.")}</audio>
        ) : (
          <p>{t("Không tìm thấy lời nhắn.")}</p>
        )}
        <div className="mh-actions"><Link className="mh-text-link" href="/">{t("Khám phá Miên Hương")}</Link></div>
      </section>
    </>
  );
}
