import { pricing } from '@/lib/pricing';
import { formatPrice } from '@/lib/data';
import { StoreImage as Image } from '@/components/store-image';
import Link from 'next/link';
import { ArrowRight, AudioLines, Layers3, ScanLine, Sparkles } from 'lucide-react';
import { imageUrl } from '@/lib/data';
import { collections, products } from '@/lib/mien-huong';

const productLines = [
  {
    name: 'Chạm Hương',
    type: 'Bộ thử mùi · 3 × 20 g',
    price: pricing.discovery,
    body: 'Chọn ba mùi muốn thử. Mỗi mùi nằm trong một cây nến nhỏ 20g để bạn khám phá theo nhịp của mình.',
    href: '/cham-huong',
    action: 'Chọn ba mùi',
    image: 'photo-1602523961358-f9f03dd557db',
    alt: 'Các ngọn nến nhỏ trong ánh sáng ấm',
  },
  {
    name: 'Gửi Hương',
    type: 'Nến bộ sưu tập · 180 g',
    price: pricing.signature,
    body: 'Từ căn bếp nhà bà đến một góc phố ngày thu, mỗi hũ nến 180g gửi lại một câu chuyện Việt.',
    href: '/collections',
    action: 'Xem nến bộ sưu tập',
    image: 'photo-1603006905003-be475563bc59',
    alt: 'Hũ nến đang cháy trong không gian ấm',
  },
  {
    name: 'Dệt Hương',
    type: 'Nến cá nhân hóa · 180 g',
    price: pricing.studio,
    body: 'Chọn một mùi hoặc ba tầng sáp, màu men và họa tiết. Dành một chỗ trên hũ cho lời nhắn của riêng bạn.',
    href: '/studio',
    action: 'Tạo nến của bạn',
    image: 'photo-1578749556568-bc2c40e68b61',
    alt: 'Bề mặt men trên các món đồ gốm',
  },
] as const;

const studioSteps = [
  { Icon: Sparkles, title: 'Kể một ký ức', description: 'Bắt đầu với một người, một nơi hay một khoảnh khắc bạn muốn giữ lại.' },
  { Icon: Layers3, title: 'Xếp ba tầng hương', description: 'Chọn thứ tự ba lớp sáp, rồi thiết kế màu men, họa tiết và tên nến.' },
  { Icon: AudioLines, title: 'Gửi lời riêng', description: 'Viết hoặc ghi âm lời nhắn để người nhận mở bằng mã QR.' },
];

export default function Home() {
  const featuredStories = collections.slice(0, 3).flatMap((collection) => {
    const product = products.find((item) => item.collection === collection.slug);
    return product ? [product] : [];
  });

  return (
    <>
      <section className="mh-hero" aria-labelledby="mh-home-heading">
        <div className="mh-hero-copy">
          <p className="mh-overline">NẾN THƠM &amp; KÝ ỨC VIỆT</p>
          <h1 id="mh-home-heading">Gói ký ức Việt trong từng <em>hương thơm.</em></h1>
          <p>Nến lấy cảm hứng từ ký ức Việt, với mùi hương thân thuộc và dấu ấn do bạn chọn.</p>
          <div className="mh-actions">
            <Link className="mh-button" href="/collections">Khám phá bộ sưu tập <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link className="mh-text-link" href="/studio">Dệt hương của bạn</Link>
          </div>
        </div>
        <div className="mh-hero-image">
          <Image
            src={imageUrl('photo-1603006905003-be475563bc59', 1440)}
            alt="Ngọn nến trong ánh sáng dịu và không gian ấm áp"
            fill
            unoptimized
            preload
            sizes="(max-width: 800px) 100vw, 52vw"
          />
        </div>
      </section>

      <section className="mh-shell mh-section" aria-labelledby="mh-lines-heading">
        <header className="mh-section-heading">
          <h2 id="mh-lines-heading">Tìm hương theo cách của bạn</h2>
        </header>
        <div className="mh-line-grid">
          {productLines.map((line) => (
            <article key={line.name} className="mh-line">
              <div className="mh-entry-photo">
                <Image src={imageUrl(line.image, 760)} alt={line.alt} fill unoptimized sizes="(max-width: 580px) 90vw, 30vw" />
              </div>
              <p className="mh-overline">{line.type}</p>
              <h3>{line.name}</h3>
              <p>{line.body}</p><p><strong>{line.name==='Dệt Hương'?'Từ ':''}{formatPrice(line.price)}</strong></p>
              <Link className="mh-text-link" href={line.href}>{line.action} <ArrowRight size={14} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mh-shell mh-section"><h2>Chọn theo nhu cầu</h2><div className="v2-home-filters">
      <Link className="btn btn-outline" href="/scent-finder">Tìm mùi phù hợp</Link>
      <Link className="btn btn-outline" href="/collections?occasion=gift">Tặng quà</Link>
      <Link className="btn btn-outline" href="/collections?occasion=self">Dùng cho mình</Link>
      </div></section>
      <section className="mh-collections-band" aria-labelledby="mh-collections-heading">
        <div className="mh-shell mh-section">
          <header className="mh-section-heading mh-section-heading-row">
            <h2 id="mh-collections-heading">Bốn miền ký ức</h2>
            <Link className="mh-text-link" href="/collections">Tất cả bộ sưu tập <ArrowRight size={14} aria-hidden="true" /></Link>
          </header>
          <div className="mh-collection-grid">
            {collections.map((collection) => (
              <Link className="mh-collection" href={`/collections/${collection.slug}`} key={collection.slug}>
                <Image src={collection.image} alt="" fill unoptimized sizes="(max-width: 760px) 45vw, 23vw" />
                <span className="mh-collection-caption">
                  <strong>{collection.name}</strong>
                  <span>{collection.concept}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mh-home-studio" aria-labelledby="mh-studio-heading">
        <div className="mh-shell mh-section mh-studio-intro">
          <div>
            <p className="mh-overline">DỆT HƯƠNG</p>
            <h2 id="mh-studio-heading">Biến ký ức thành<br />một cây nến.</h2>
            <p>Một cây nến 180 g với một mùi hoặc ba tầng sáp theo trình tự bạn muốn.</p>
            <Link className="mh-button mh-button-light" href="/studio">Bước vào xưởng Dệt Hương <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <ol className="mh-studio-steps">
            {studioSteps.map(({ Icon, title, description }) => (
              <li key={title}>
                <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mh-shell mh-section" aria-labelledby="mh-stories-heading">
        <header className="mh-section-heading mh-section-heading-row">
          <div>
            <h2 id="mh-stories-heading">Chuyện của hương</h2>
            <p className="mh-qr-note"><ScanLine size={19} aria-hidden="true" /> Quét mã QR trên nến bộ sưu tập để đọc câu chuyện của từng mùi.</p>
          </div>
          <Link className="mh-text-link" href="/stories">Đọc các câu chuyện <ArrowRight size={14} aria-hidden="true" /></Link>
        </header>
        <div className="mh-story-list">
          {featuredStories.map((product) => (
            <Link key={product.slug} href={product.storyUrl}>
              <span>{product.name}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="mh-shell mh-craft" aria-labelledby="mh-craft-heading">
        <div className="mh-craft-image">
          <Image src={imageUrl('photo-1578749556568-bc2c40e68b61', 1200)} alt="Đồ gốm tráng men với những sắc độ khác nhau" fill unoptimized sizes="(max-width: 800px) 90vw, 50vw" />
        </div>
        <div className="mh-craft-copy">
          <p className="mh-overline">CẢM HỨNG GỐM VIỆT</p>
          <h2 id="mh-craft-heading">Từ màu đất đến nét men.</h2>
          <p>Dáng hũ trụ, nắp phẳng và bề mặt men bóng gợi lại gốm Bát Tràng. Những hình vẽ như cành sen, ấm trà hay cánh diều lấy cảm hứng từ các vật và cảnh quen thuộc trong đời sống Việt.</p>
          <Link className="mh-text-link" href="/about">Tìm hiểu Miên Hương <ArrowRight size={14} aria-hidden="true" /></Link>
        </div>
      </section>
      <section className="mh-shell mh-section"><h2>Câu hỏi thường gặp</h2><p>Cách thử mùi, chăm sóc nến và gửi quà cùng Miên Hương.</p><Link className="text-link" href="/faq">Xem hướng dẫn</Link></section>
    </>
  );
}
