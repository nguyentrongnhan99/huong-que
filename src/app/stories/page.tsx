import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { storyIntroduction } from '@/lib/scent-editorial';
import { storyCollections } from '@/lib/story-editorial';
import styles from './stories.module.css';

export const metadata: Metadata = {
  title: 'Chuyện của Hương',
  description: 'Vạn điều để kể, từ một thoáng hương. Mười sáu câu chuyện từ bốn miền ký ức của Miên Hương.',
};

export default function StoriesPage() {
  return (
    <div className={styles.stories}>
      <header className={styles.hero}>
        <h1><Image src="/mien-huong/brand/stories-wordmark.webp" alt="Chuyện của Hương" width={760} height={166} preload /></h1>
        <p className={styles.heroTagline}>{storyIntroduction.title}</p>
        <div className={styles.introduction}>
          {storyIntroduction.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </header>

      <nav className={styles.navigation} aria-label="Bộ sưu tập câu chuyện">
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
            <p className={styles.tagline}>{collection.tagline}</p>
            <div className={styles.collectionCopy}>
              {collection.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <Link className={`text-link ${styles.link}`} href={`/collections/${collection.slug}`}>
              Xem bộ sưu tập <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </header>
          <div className={styles.collectionImage}>
            <Image src={collection.image} alt={`Hộp nến bộ sưu tập ${collection.title}`} fill sizes="(max-width: 1100px) 92vw, 1060px" />
          </div>
          <ul className={styles.storyGrid}>
            {collection.stories.map(story => (
              <li className={styles.storyCard} key={story.slug}>
                <div className={styles.storyImage}>
                  <Image src={story.image} alt="" fill sizes="(max-width: 599px) 92vw, (max-width: 1099px) 45vw, 24vw" />
                </div>
                <div className={styles.storyCardCopy}>
                  <h3>{story.title}</h3>
                  <p className={styles.tagline}>{story.tagline}</p>
                  <Link
                    className={`text-link ${styles.link}`}
                    href={`/stories/${story.slug}`}
                    aria-label={`Xem chi tiết câu chuyện ${story.title}`}
                  >
                    Xem chi tiết <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
