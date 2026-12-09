import { serverText } from '@/lib/server-locale';
import { englishEditorial, englishProducts } from '@/lib/english-content';
import { getLocale } from '@/lib/server-locale';
import Image from 'next/image';
import { LocaleLink as Link } from '@/components/locale-provider';
import { ArrowRight, AudioLines, Layers3, Sparkles } from 'lucide-react';
import { BrandHero, BrandPhoto } from '@/components/brand-editorial';
import { DiscoveryPhoto } from '@/components/discovery-photo';
import styles from '@/components/brand-editorial.module.css';
import { formatPrice } from '@/lib/data';
import { collections, products } from '@/lib/mien-huong';
import { pricing } from '@/lib/pricing';
import { storyIntroduction } from '@/lib/scent-editorial';

const featured = ['huong-toc-nguoi-thuong', 'tram-thom-nep-nha', 'tra-man'];
const steps = [
  { Icon: Sparkles, title: 'Bắt đầu từ ký ức hoặc sở thích', copy: 'Kể một kỷ niệm hoặc chọn gu hương để nhận gợi ý.' },
  { Icon: Layers3, title: 'Xếp từ một đến ba tầng hương', copy: 'Chọn mùi, màu sáp, sắc men và họa tiết cho hũ.' },
  { Icon: AudioLines, title: 'Gửi lời theo hương', copy: 'Đặt tên nến, viết thiệp hoặc gửi lời qua mã QR.' },
];

const community = [
  ['1.200+', 'Ký ức được lưu giữ'],
  ['20+', 'Mùi hương Việt'],
  ['350+', 'Ngọn nến mang dấu ấn riêng'],
  ['25+', 'Tỉnh thành có dấu chân Miên Hương'],
];

const communityFeedback = [
  ["Mùi hương của những ngày bên bà","Mùi bồ kết khiến mình nhớ đến những buổi chiều bà ngồi gội đầu ngoài sân. Một mùi hương tưởng chừng đã quên, vậy mà khi thắp nến lên, mọi thứ lại ùa về.","Minh Anh · 22 tuổi, Hà Nội","Sản phẩm: Hương tóc người thương - BST “Nếp nhà xưa”"],
  ["Một món quà gửi về nhà","Mình đi học xa nhà nên muốn gửi mẹ một món quà thật riêng. Mình kể về căn bếp ngày xưa, chọn mùi hương và thu âm lời chúc. Mẹ có thể nghe giọng mình mỗi khi quét mã QR trên nến.","Phương Linh · 21 tuổi, Du học","Sản phẩm: Dệt Hương – Memory Studio"],
  ["Một chút Việt Nam trong căn phòng nhỏ","Mình thích cách Miên Hương đưa những mùi hương rất Việt vào một sản phẩm hiện đại. Chiếc hũ gốm cũng đẹp đến mức khi dùng hết nến, mình vẫn muốn giữ lại để trang trí bàn làm việc.","Hoàng Nam · 27 tuổi, TP. Hồ Chí Minh","Sản phẩm: Hương góc phố - BST “Phố Thị”"],
] as const;

export default async function Home() {
  const t = await serverText();
  const en = (await getLocale()) === "en" ? englishEditorial : null;
  const stories = featured.flatMap(slug => products.find(item => item.slug === slug) ?? []);
  return (
    <>
      <BrandHero home title={en ? "Vietnamese memories, woven in scent." : undefined}>
        <p>{en ? "Discover a familiar fragrance or make a candle that holds a memory of your own." : "Giữ gìn hồn Việt qua từng làn hương, thắp sáng ký ức trong từng ngọn nến"}</p>
        <div className={styles.actions}>
          <Link className="btn" href="/studio">{t("Dệt hương ngay") + " "}<ArrowRight size={16} aria-hidden="true" /></Link>
          <Link className="btn btn-outline" href="/collections">{en ? "Explore our candles" : t("Khám phá bộ sưu tập")}</Link>
        </div>
      </BrandHero>

      <section className={styles.section} aria-labelledby="home-stories">
        <div className={`${styles.shell} ${styles.split}`} data-brand-reveal>
          <BrandPhoto src="/mien-huong/brand/brand-story.webp" alt={t("Người thợ rót sáp vào hũ gốm men lam")} />
          <div className={styles.copy}>
            <p className="mh-overline">{t("Chuyện của Hương")}</p>
            <h2 id="home-stories">{en?.stories.lead ?? storyIntroduction.title}</h2>
            <p>{en?.stories.intro[0] ?? storyIntroduction.paragraphs[0]}</p>
            <ul className={styles.storyLinks}>
              {stories.map(product => (
                <li key={product.slug}><Link href={product.storyUrl}>{(en && englishProducts[product.slug]?.name) || product.name}<ArrowRight size={16} aria-hidden="true" /></Link></li>
              ))}
            </ul>
            <div className={styles.actions}>
              <Link className="btn btn-outline" href="/stories">{t("Đọc các câu chuyện")}</Link>
              <Link className="text-link" href="/about">{t("Về Miên Hương")}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.surface}`} aria-labelledby="home-discovery">
        <div className={`${styles.shell} ${styles.split} ${styles.reverse}`} data-brand-reveal>
          <DiscoveryPhoto className={styles.photo} alt={t("Bộ thử Chạm Hương trên nền vải")} />
          <div className={styles.copy}>
            <p className="mh-overline">Chạm Hương · {formatPrice(pricing.discovery)}</p>
            <h2 id="home-discovery">{en?.discovery.hook ?? t("Chưa biết bắt đầu từ mùi hương nào?")}</h2>
            <p>{en?.discovery.support ?? t("Ba cây nến sáp trắng 20g, ba mùi hương để bạn khám phá.")}</p>
            <Link className="btn" href="/cham-huong#chon-mui">{t("Khám phá ngay") + " "}<ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="home-collections">
        <div className={styles.shell} data-brand-reveal>
          <header className={styles.collectionHeading}>
            <div>
              <p className="mh-overline">{t("Gửi Hương")}</p>
              <h2 id="home-collections">{t("Bốn miền ký ức")}</h2>
              <p>{t("Nến nguyên bản và nến phối hương từ nếp nhà, bốn mùa, phố thị và ngày Tết.")}</p>
            </div>
            <div className={styles.actions}>
              <Link className="btn btn-outline" href="/collections?view=original">{t("Nến nguyên bản")}</Link>
              <Link className="text-link" href="/collections">{t("Tất cả bộ sưu tập") + " "}<ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
          </header>
          <div className={styles.collectionGrid}>
            {collections.map(collection => (
              <Link href={`/collections/${collection.slug}`} className={styles.collectionCard} key={collection.slug}>
                <div className={styles.collectionPhoto}>
                  <Image src={collection.image} alt="" fill unoptimized sizes="(max-width: 760px) 44vw, 24vw" />
                </div>
                <div>
                  <h3>{collection.name} <ArrowRight size={16} aria-hidden="true" /></h3>
                  <p>{t(collection.concept)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.surface}`} aria-labelledby="home-studio">
        <div className={`${styles.shell} ${styles.split}`} data-brand-reveal>
          <BrandPhoto src="/mien-huong/brand/studio-photo.webp" alt={t("Nến gốm men lam bên cốm, gỗ và lá sen")} />
          <div className={styles.copy}>
            <p className="mh-overline">{t("Dệt Hương")}</p>
            <h2 id="home-studio">{en?.community.ctaTitle ?? "Nếu ký ức có mùi hương, bạn sẽ kể câu chuyện nào?"}</h2>
            <p>{t("Nến cá nhân hóa 180g, từ") + " "}{formatPrice(pricing.studio)}.</p>
            <ul className={styles.featureList}>
              {steps.map(({ Icon, title, copy }) => <li key={title}><Icon size={21} aria-hidden="true" /><div><strong>{title}</strong><p>{copy}</p></div></li>)}
            </ul>
            <Link className="btn" href="/studio">{t("Bắt đầu Dệt Hương") + " "}<ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.community}`} aria-labelledby="home-community">
        <div className={styles.shell} data-brand-reveal>
          <p className="mh-overline">{en?.community.label ?? "Cộng đồng & Những miền ký ức"}</p>
          <h2 id="home-community">{en?.community.title ?? "Mỗi Mùi Hương, Một Miền Ký Ức"}</h2>
          <p>{en?.community.intro ?? "Cùng Miên Hương lưu giữ những điều thân thuộc, kể lại những câu chuyện chưa phai và trao gửi yêu thương qua từng ngọn nến."}</p>
          <blockquote>{en?.community.quote ?? "Có những ký ức không cần gọi tên, chỉ cần một mùi hương để tìm về"}</blockquote>
          <dl>{(en?.community.metrics ?? community).map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <div className={styles.communityFeedback} aria-label={t("Chia sẻ từ cộng đồng")}>
            {(en?.community.reviews ?? communityFeedback).map(([title, quote, person, product]) => (
              <figure key={title}><h3>{title}</h3><blockquote>{en ? quote : `“${quote}”`}</blockquote><figcaption><strong>{person}</strong><span>{product.replace("\v", " · ")}</span></figcaption></figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
