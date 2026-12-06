import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Flame, HandHeart, Leaf, PenLine, Sprout } from 'lucide-react';
import { BrandHero, BrandPhoto, brandSlogan } from '@/components/brand-editorial';
import styles from '@/components/brand-editorial.module.css';
import { studioGlazes } from '@/lib/studio';

export const metadata: Metadata = {
  title: 'Về Miên Hương',
  description: 'Gìn giữ hồn Việt qua từng tầng hương, thắp sáng ký ức trong từng ngọn nến',
};

const brandStory = [
  'Có những ký ức chẳng cần đến một bức ảnh để nhớ về. Đôi khi, chỉ một thoáng hương bồ kết cũng đủ đưa ta trở về những buổi chiều bên bà, một chút hương cốm gợi nhớ mùa thu Hà Nội, hay mùi trầm thoang thoảng khiến ta nhớ đến những ngày Tết sum vầy. Những mùi hương bình dị ấy, qua năm tháng, đã trở thành một phần trong ký ức và tâm hồn người Việt.',
  'Miên Hương ra đời từ mong muốn lưu giữ những điều thân thuộc ấy. Lấy cảm hứng từ những câu chuyện của ông bà, cha mẹ và người trẻ, chúng mình kết nối những tầng hương mang bản sắc Việt với vẻ đẹp thủ công của gốm Bát Tràng, nơi từng sắc men, nét vẽ và họa tiết đều mang dấu ấn của văn hóa làng nghề.',
  'Nhưng mỗi người lại có một miền ký ức khác nhau. Vì thế, Miên Hương trao cho bạn cơ hội tự tay dệt nên ngọn nến của riêng mình – từ mùi hương, màu men, họa tiết đến những lời thương chưa kịp nói. Một ngọn nến không chỉ để thắp sáng không gian, mà còn để lưu giữ một câu chuyện, nhớ về một người hay gửi trao một phần yêu thương.',
  'Chúng mình tin rằng văn hóa Việt không chỉ thuộc về quá khứ. Văn hóa vẫn có thể hiện diện trong từng góc nhà, từng món quà và từng khoảnh khắc của cuộc sống hiện đại. Ngay cả khi ngọn nến đã cháy hết, chiếc hũ gốm vẫn có thể ở lại, để những câu chuyện được tiếp tục viết nên.',
];

const values = [
  { Icon: Sprout, title: 'Di sản văn hóa', copy: 'Khơi nguồn sáng tạo từ những mùi hương, phong tục và ký ức thân thuộc trong đời sống Việt Nam, đưa giá trị văn hóa vào sản phẩm đương đại.' },
  { Icon: Flame, title: 'Nghệ thuật thủ công', copy: 'Tôn vinh kỹ thuật chế tác và sự sáng tạo của nghệ nhân Việt Nam thông qua những sản phẩm gốm Bát Tràng mang giá trị thẩm mỹ và tính thủ công.' },
  { Icon: HandHeart, title: 'Kết nối cảm xúc', copy: 'Tạo nên những trải nghiệm hương thơm có khả năng gợi nhớ, khơi dậy tình cảm gia đình, quê hương và những khoảnh khắc đáng trân trọng.' },
  { Icon: PenLine, title: 'Cá nhân hóa', copy: 'Trao cơ hội để khách hàng gửi gắm câu chuyện, thông điệp và dấu ấn riêng vào sản phẩm.' },
  { Icon: Leaf, title: 'Phát triển bền vững', copy: 'Khuyến khích tiêu dùng có trách nhiệm qua việc tái sử dụng hũ gốm và hạn chế rác thải.' },
];

export default function About() {
  return (
    <>
      <BrandHero><p>Gìn giữ hồn Việt qua từng tầng hương, thắp sáng ký ức trong từng ngọn nến</p></BrandHero>

      <section id="cau-chuyen-thuong-hieu" className={`${styles.section} ${styles.surface} ${styles.brandStory}`} aria-labelledby="about-story">
        <div className={`${styles.shell} ${styles.split} ${styles.longSplit}`} data-brand-reveal>
          <BrandPhoto src="/mien-huong/brand/brand-story.webp" alt="Người thợ rót sáp vào hũ men lam trong gian gốm" />
          <div className={styles.copy}>
            <p className="mh-overline">Câu chuyện thương hiệu</p>
            <h2 id="about-story">Miên Hương – Gói Hồn Việt, Dệt Miền Ký Ức</h2>
            {brandStory.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <blockquote className={styles.storyQuote}>Bởi có những miền ký ức, chỉ cần thắp lên là thấy mình trở về</blockquote>
            <Link className="btn" href="/studio#bat-dau">Bắt đầu dệt hương <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="about-mission">
        <div className={`${styles.shell} ${styles.split} ${styles.reverse}`} data-brand-reveal>
          <BrandPhoto src="/mien-huong/brand/mission.webp" className={styles.rightPhoto} alt="Nến men lam thắp sáng bên lá sen và cốm" />
          <div className={styles.copy}>
            <p className="mh-overline">Sứ mệnh</p>
            <h2 id="about-mission">Gìn Giữ Hồn Việt, Kết Nối Yêu Thương</h2>
            <blockquote className={styles.quotePanel}>Miên Hương ở đây để giúp bạn tự tay gói ghém nỗi nhớ, lời thương vào một món quà thật sự dành riêng cho người nhận.</blockquote>
            <p>Chúng mình kết nối những mùi hương quen thuộc của đất Việt với vẻ đẹp thủ công của gốm Bát Tràng, để mỗi hũ nến không chỉ mang lại cảm giác bình yên khi thắp lên, mà còn góp phần giữ lửa văn hóa làng nghề và giúp người trẻ thêm yêu những nét đẹp truyền thống.</p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.artSection}`} aria-labelledby="about-vision">
        <Image src="/mien-huong/brand/vision.webp" alt="" fill sizes="100vw" unoptimized />
        <div className={styles.visionPanel} data-brand-reveal>
          <p className="mh-overline">Tầm nhìn</p>
          <h2 id="about-vision" className={styles.visionTitle}>Để Hồn Việt Mãi Tỏa Hương</h2>
          <p className={styles.visionText}>Miên Hương mong một ngày những mùi hương mộc mạc sẽ không chỉ nằm trong ký ức mỗi người mà còn hiện diện thực tế trong từng góc nhà, trên bàn làm việc và theo chân người Việt đi khắp mọi miền. Chúng mình hướng tới trở thành cái tên quen thuộc mỗi khi ai đó muốn tìm lại một chút bình yên mang hồn Việt, hay giữ gìn một kỷ niệm thân thương cho riêng mình. Qua từng chiếc hũ gốm nhỏ bé ấy, chúng mình kỳ vọng vẻ đẹp của quê hương Việt Nam sẽ từng bước được lan tỏa và trân quý ở khắp nơi trên <span className={styles.keepTogether}>thế giới.</span></p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.artSection} ${styles.coreValues}`} aria-labelledby="about-values">
        <Image src="/mien-huong/brand/values.webp" alt="" fill sizes="100vw" unoptimized />
        <div className={styles.shell} data-brand-reveal>
          <header>
            <p className="mh-overline">Giá trị cốt lõi</p>
            <h2 id="about-values">Những Giá Trị Làm Nên Miên Hương</h2>
          </header>
          <ul className={styles.valuesGrid}>
            {values.map(({ Icon, title, copy }) => (
              <li key={title}><Icon size={24} strokeWidth={1.5} aria-hidden="true" /><h3>{title}</h3><p>{copy.replace(/ (?=\S+$)/, '\u00a0')}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.surface}`} aria-labelledby="about-quality" id="gallery-gom">
        <div className={`${styles.shell} ${styles.split}`} data-brand-reveal>
          <BrandPhoto src="/mien-huong/brand/quality.webp" alt="Hũ nến men lam đang cháy trên mặt bàn gỗ" />
          <div className={styles.copy}>
            <p className="mh-overline">Chất lượng &amp; thủ công</p>
            <h2 id="about-quality">Chất lượng sản phẩm</h2>
            <p>Hũ nến lấy cảm hứng từ dáng trụ, nắp phẳng và sắc men gốm Bát Tràng. Những hình ảnh như ấm trà, hoa bưởi, cánh diều đi vào thiết kế bằng đường nét gọn gàng của hôm nay.</p>
            <p>Bảng màu dưới đây là minh họa.</p>
            <ul className={styles.glazes}>
              {studioGlazes.map(glaze => <li key={glaze.id}><span aria-hidden="true" style={{ backgroundColor: glaze.color }} />{glaze.name}</li>)}
            </ul>
            <Link className="text-link" href="/studio">Thử màu men trong Studio <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.artSection} ${styles.closing}`} aria-labelledby="about-closing">
        <Image src="/mien-huong/brand/closing.webp" alt="" fill sizes="100vw" unoptimized />
        <div className={styles.visionPanel} data-brand-reveal>
          <h2 id="about-closing">{brandSlogan}</h2>
          <p>Miên Hương mang những mùi hương thân thuộc của đất Việt kết hợp cùng nét gốm Bát Tràng thủ công, để mỗi ngọn nến là một lát cắt văn hóa, một câu chuyện riêng, và một nhịp cầu đưa bạn trở về với những điều thân thương nhất.</p>
          <div className={styles.actions}>
            <Link className="btn" href="/collections">Khám phá bộ sưu tập</Link>
            <Link className="btn btn-outline" href="/studio">Dệt hương ngay</Link>
          </div>
        </div>
      </section>
    </>
  );
}
