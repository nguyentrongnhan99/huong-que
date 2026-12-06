import Image from 'next/image';
import type { ReactNode } from 'react';
import styles from './brand-editorial.module.css';

export const brandSlogan = 'Gói hồn Việt, dệt miền ký ức.';

export function BrandHero({ children, home = false, title = brandSlogan }: { children: ReactNode; home?: boolean; title?: string }) {
  return (
    <section className={`${styles.hero} ${home ? styles.homeHero : ''}`} aria-labelledby="brand-hero-heading">
      <Image src="/mien-huong/brand/hero.webp" alt="" fill sizes="100vw" unoptimized preload />
      <div className={styles.heroInner}>
        <Image src="/mien-huong/brand/wordmark.webp" className={styles.heroMark} alt="Miên Hương" width={760} height={413} unoptimized />
        <h1 id="brand-hero-heading">{title}</h1>
        {children}
      </div>
    </section>
  );
}

export function BrandPhoto({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`${styles.photo} ${className}`}>
      <Image src={src} alt={alt} fill sizes="(max-width: 760px) 92vw, 46vw" unoptimized />
    </div>
  );
}
