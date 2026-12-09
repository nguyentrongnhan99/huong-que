import { serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import { LocaleLink as Link } from '@/components/locale-provider';

export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return { title: t('Nghệ nhân · Gốm Bát Tràng') };
}

export default async function Craft() {
  const t = await serverText();
  return (
    <>
      <header className="mh-page-hero">
        <p className="mh-overline">Nghệ nhân</p>
        <h1>Từ màu đất đến nét men</h1>
        <p>Dáng hũ gốm tròn, thành thẳng, nắp phẳng và sắc men bóng gợi lại vẻ thân thuộc của gốm Bát Tràng.</p>
      </header>
      <section className="mh-prose mh-section" aria-label="Thiết kế hũ và hộp nến">
        <h2>Sắc men</h2>
        <p>Miên Hương chọn các sắc trắng ngà, vàng rơm nhạt, nâu da lươn, nâu đỏ trầu, xanh rêu, xanh men ngọc và trắng ngà vẽ lam để gợi nhớ màu đất, màu lá và vật dụng trong nhà.</p>
        <h2>Họa tiết</h2>
        <p>Hoa sen, hoa bưởi, hoa cúc, hoa sữa, ấm trà, xe đạp, bông lúa, đống rơm, cánh diều và chim én là những hình ảnh được đưa vào thiết kế hũ.</p>
        <h2>Hộp quà</h2>
        <p>Mỗi bộ sưu tập có hộp giấy màu và họa tiết riêng. Những thiết kế quà tặng lấy cảm hứng từ mái nhà truyền thống, cửa chớp và hộp bát giác. Nến có sẵn đi kèm hộp giấy, với lựa chọn nâng cấp hộp quà.</p>
        <div className="mh-actions">
          <Link className="mh-button" href="/studio">Chọn men và họa tiết</Link>
          <Link className="mh-text-link" href="/collections">{t("Khám phá bộ sưu tập")}</Link>
        </div>
      </section>
    </>
  );
}
