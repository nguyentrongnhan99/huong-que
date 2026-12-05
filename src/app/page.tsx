import Link from 'next/link';
import { ArrowRight, AudioLines, Layers3, Sparkles } from 'lucide-react';
import { StoreImage as Image } from '@/components/store-image';
import { formatPrice, imageUrl } from '@/lib/data';
import { collections, products } from '@/lib/mien-huong';
import { pricing } from '@/lib/pricing';
import { storyIntroduction } from '@/lib/scent-editorial';

const studioSteps = [
  { Icon: Sparkles, title: 'Bắt đầu từ ký ức hoặc sở thích', description: 'Kể một kỷ niệm hoặc chọn gu hương để nhận gợi ý.' },
  { Icon: Layers3, title: 'Xếp từ một đến ba tầng hương', description: 'Chọn mùi, màu sáp, sắc men và họa tiết cho hũ.' },
  { Icon: AudioLines, title: 'Gửi lời theo hương', description: 'Đặt tên nến, viết thiệp hoặc gửi giọng nói để người nhận mở bằng mã QR.' },
];

const community = [
  ['1.200+', 'Ký ức được lưu giữ'],
  ['20+', 'Mùi hương Việt'],
  ['350+', 'Ngọn nến mang dấu ấn riêng'],
  ['25+', 'Tỉnh thành có dấu chân Miên Hương'],
];

export default function Home() {
  const featuredStories = ['huong-toc-nguoi-thuong','tram-thom-nep-nha','tra-man'].flatMap(slug=>products.find(item=>item.slug===slug) ?? []);
  return (
    <>
      <section className="feedback-home-hero" aria-labelledby="mh-home-heading">
        <Image src={imageUrl('photo-1603006905003-be475563bc59',1600)} alt="" fill unoptimized preload sizes="100vw"/>
        <div className="mh-shell">
          <Link href="/about" className="mh-overline">Về Miên Hương</Link>
          <h1 id="mh-home-heading">Gói hồn Việt,<br/><em>dệt miền ký ức.</em></h1>
          <p>Những mùi hương thân thuộc từ miền ký ức Việt, được thắp lên theo dấu ấn riêng của mỗi người.</p>
          <div className="mh-actions">
            <Link className="mh-button mh-button-light" href="/studio">Dệt hương ngay <ArrowRight size={17} aria-hidden="true"/></Link>
            <Link className="feedback-hero-link" href="/collections">Khám phá bộ sưu tập</Link>
          </div>
        </div>
      </section>

      <section className="mh-shell mh-section" aria-labelledby="mh-stories-heading">
        <header className="mh-section-heading mh-section-heading-row">
          <div><h2 id="mh-stories-heading">Chuyện của Hương</h2><p>{storyIntroduction.title}</p></div>
          <Link className="mh-text-link" href="/stories">Đọc các câu chuyện <ArrowRight size={16} aria-hidden="true"/></Link>
        </header>
        <div className="mh-story-list">{featuredStories.map(product=><Link key={product.slug} href={product.storyUrl}><span>{product.name}</span><ArrowRight size={18} aria-hidden="true"/></Link>)}</div>
      </section>

      <section className="mh-shell feedback-home-sample" aria-labelledby="mh-discover-heading">
        <div className="feedback-home-sample-photo"><Image src="/mien-huong/bo-thu.webp" alt="Ảnh minh họa các ngọn nến nhỏ đặt trên đế gỗ" fill unoptimized sizes="(max-width: 680px) 100vw, 48vw"/></div>
        <div>
          <p className="mh-overline">Chạm Hương · {formatPrice(pricing.discovery)}</p>
          <h2 id="mh-discover-heading">Newbie chọn nến thơm?<br/>Để Chạm Hương dẫn đường!</h2>
          <p>Ba cây nến sáp trắng 20 g, ba mùi hương để bạn khám phá.</p>
          <Link className="mh-button" href="/cham-huong#chon-mui">Khám phá ngay <ArrowRight size={17} aria-hidden="true"/></Link>
        </div>
      </section>

      <section className="mh-collections-band" aria-labelledby="mh-collections-heading">
        <div className="mh-shell mh-section">
          <header className="mh-section-heading mh-section-heading-row">
            <div><h2 id="mh-collections-heading">Gửi Hương</h2><p>Nến nguyên bản và nến phối hương từ bốn miền ký ức.</p></div>
            <div className="mh-actions"><Link className="mh-text-link" href="/collections?view=original">Nến nguyên bản</Link><Link className="mh-text-link" href="/collections">Bộ sưu tập <ArrowRight size={16} aria-hidden="true"/></Link></div>
          </header>
          <div className="mh-collection-grid">{collections.map(collection=><Link className="mh-collection" href={`/collections/${collection.slug}`} key={collection.slug}>
            <Image src={collection.image} alt="" fill unoptimized sizes="(max-width: 760px) 45vw, 23vw"/>
            <span className="mh-collection-caption"><strong>{collection.name}</strong><span>{collection.concept}</span></span>
          </Link>)}</div>
        </div>
      </section>

      <section className="mh-home-studio" aria-labelledby="mh-studio-heading">
        <div className="mh-shell mh-section mh-studio-intro">
          <div><p className="mh-overline">Dệt Hương</p><h2 id="mh-studio-heading">Tự tay dệt nên<br/>miền hương của bạn.</h2><p>Nến cá nhân hóa 180 g, từ {formatPrice(pricing.studio)}.</p><Link className="mh-button mh-button-light" href="/studio">Bắt đầu thiết kế <ArrowRight size={17} aria-hidden="true"/></Link></div>
          <ol className="mh-studio-steps">{studioSteps.map(({ Icon, title, description })=><li key={title}><Icon size={22} strokeWidth={1.5} aria-hidden="true"/><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol>
        </div>
      </section>

      <section className="mh-shell mh-section feedback-community" aria-labelledby="mh-community">
        <p className="mh-overline">Cộng đồng Miên Hương</p>
        <h2 id="mh-community">Mỗi Mùi Hương, Một Miền Ký Ức</h2>
        <p>Cùng Miên Hương lưu giữ những điều thân thuộc, kể lại những câu chuyện chưa phai và trao gửi yêu thương qua từng ngọn nến.</p>
        <blockquote>Có những ký ức không cần gọi tên, chỉ cần một mùi hương để tìm về.</blockquote>
        <dl>{community.map(([value,label])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </section>

      <section className="mh-shell mh-craft" aria-labelledby="mh-craft-heading">
        <div className="mh-craft-image"><Image src={imageUrl('photo-1578749556568-bc2c40e68b61',1200)} alt="Đồ gốm tráng men với những sắc độ khác nhau" fill unoptimized sizes="(max-width: 800px) 90vw, 50vw"/></div>
        <div className="mh-craft-copy"><p className="mh-overline">Nghệ nhân</p><h2 id="mh-craft-heading">Từ màu đất đến nét men.</h2><p>Dáng hũ, sắc men và họa tiết của Miên Hương lấy cảm hứng từ những nét quen thuộc của gốm Bát Tràng.</p><Link className="mh-text-link" href="/artisans">Khám phá nghề gốm <ArrowRight size={16} aria-hidden="true"/></Link></div>
      </section>
    </>
  );
}
