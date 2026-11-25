import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Lời nhắn bằng giọng nói',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
};

export default async function VoicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <>
      <header className="mh-page-hero">
        <p className="mh-overline">LỜI NHẮN DÀNH RIÊNG CHO BẠN</p>
        <h1>Nghe lời chúc</h1>
        <p>Một lời nhắn được gửi cùng cây nến của bạn.</p>
      </header>
      <section className="mh-prose mh-section" aria-label="Phát lời nhắn">
        {/^[a-f0-9]{48}$/.test(id) ? (
          <audio className="mh-voice-player" controls preload="metadata" src={`/api/voice/${id}`}>
            Trình duyệt này chưa hỗ trợ phát âm thanh.
          </audio>
        ) : (
          <p>Không tìm thấy lời nhắn.</p>
        )}
        <div className="mh-actions"><Link className="mh-text-link" href="/">Khám phá Miên Hương</Link></div>
      </section>
    </>
  );
}
