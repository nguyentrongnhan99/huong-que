import { englishEditorial, getEnglishCollectionStory } from '@/lib/english-content';
import { getLocale, serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import Image from 'next/image';
import { LocaleLink as Link } from '@/components/locale-provider';
import { ArrowUpRight } from 'lucide-react';
import { storyIntroduction } from '@/lib/scent-editorial';
import { storyCollections } from '@/lib/story-editorial';
import styles from './stories.module.css';

export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return {
  title: t('Chuyện của Hương'),
  description: t('Vạn điều để kể, từ một thoáng hương. Mười sáu câu chuyện từ bốn miền ký ức của Miên Hương.'),
};
}

export default async function StoriesPage() {
  const t = await serverText();
  const en = (await getLocale()) === "en" ? englishEditorial.stories : null;
  return (
    <div className={styles.stories}>
      <header className={styles.hero}>
        <h1><Image src="/mien-huong/brand/stories-wordmark.webp" alt={en?.title ?? t("Chuyện của Hương")} width={760} height={166} preload /></h1>
        <p className={styles.heroTagline}>{en?.lead ?? storyIntroduction.title}</p>
        <div className={styles.introduction}>
          {(en?.intro ?? storyIntroduction.paragraphs).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </header>

      <nav className={styles.navigation} aria-label={t("Bộ sưu tập câu chuyện")}>
        <ul>
          {storyCollections.map(collection => (
            <li key={collection.slug}><a className="text-link" href={`#${collection.slug}`}>{collection.title}</a></li>
          ))}
        </ul>
      </nav>

      {storyCollections.map(collection => (
        <section className={styles.collection} id={collection.slug} key={collection.slug} aria-labelledby={`${collection.slug}-title`}>
          <header className={styles.collectionHeader}>
            <h2 id={`${collection.slug}-title`}>{collection.title}</h2>
            <p className={styles.tagline}>{en && collection.slug === "nep-nha-xua" ? en.home.tagline : collection.tagline}</p>
            <div className={styles.collectionCopy}>
              {(en && collection.slug === "nep-nha-xua" ? en.home.paragraphs : collection.paragraphs).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <Link className={`text-link ${styles.link}`} href={`/collections/${collection.slug}`}>{t("Xem bộ sưu tập") + " "}<ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </header>
          <div className={styles.collectionImage}>
            <Image src={collection.image} alt={`Hộp nến bộ sưu tập ${collection.title}`} fill sizes="(max-width: 1100px) 92vw, 1060px" />
          </div>
          <ul className={styles.storyGrid}>
            {collection.stories.map(story => {
              const englishStory = en ? getEnglishCollectionStory(story.slug) : undefined;
              const title = englishStory?.title ?? story.title;
              return (
                <li className={styles.storyCard} key={story.slug}>
                  <div className={styles.storyImage}>
                    <Image src={story.image} alt="" fill sizes="(max-width: 599px) 92vw, (max-width: 1099px) 45vw, 24vw" />
                  </div>
                  <div className={styles.storyCardCopy}>
                    <h3>{title}</h3>
                    <p className={styles.tagline}>{englishStory?.tagline ?? story.tagline}</p>
                    <Link
                      className={`text-link ${styles.link}`}
                      href={`/stories/${story.slug}`}
                      aria-label={en ? `Read the story: ${title}` : `Xem chi tiết câu chuyện ${title}`}
                    >
                      {en?.cta ?? t("Xem chi tiết")} <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
