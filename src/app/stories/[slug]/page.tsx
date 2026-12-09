import { serverText } from '@/lib/server-locale';
import { englishEditorial } from '@/lib/english-content';
import { getLocale } from '@/lib/server-locale';
import type { Metadata } from 'next';
import Image from 'next/image';
import { LocaleLink as Link } from '@/components/locale-provider';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { CatalogBreadcrumb } from '@/components/collection-card';
import { StoreImage } from '@/components/store-image';
import { allProducts, getCollection, getProduct } from '@/lib/mien-huong';
import { getEditorialStory } from '@/lib/story-editorial';
import styles from '../stories.module.css';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allProducts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const en = (await getLocale()) === "en" ? englishEditorial.stories.products[slug as keyof typeof englishEditorial.stories.products] : null;
  const editorial = getEditorialStory(slug)?.story;
  const product = getProduct(slug);
  const title = en?.title ?? editorial?.title ?? product?.name;
  return {
    title: title ? `${title} · Chuyện của Hương` : 'Chuyện của Hương',
    description: en?.tagline ?? editorial?.tagline ?? product?.description,
  };
}

export default async function ScentStoryPage({ params }: PageProps) {
  const t = await serverText();
  const { slug } = await params;
  const en = (await getLocale()) === "en" ? englishEditorial.stories.products[slug as keyof typeof englishEditorial.stories.products] : null;
  const product = getProduct(slug);
  if (!product) notFound();

  const editorial = getEditorialStory(slug);
  const title = editorial?.story.title ?? product.name;
  const tagline = en?.tagline ?? editorial?.story.tagline ?? product.meaning;
  const collection = editorial?.collection.title ?? getCollection(product.collection)?.name ?? 'Hương nguyên bản';
  const storyImage = editorial?.story.image;
  const paragraphs = en?.paragraphs ?? editorial?.story.paragraphs ?? product.story.split('\n\n');
  const collectionStoriesUrl = product.collection ? `/stories#${product.collection}` : '/stories';

  return (
    <div className={styles.articleShell}>
      <CatalogBreadcrumb>
        <Link href="/stories">{t("Chuyện của Hương")}</Link>
        <span aria-current="page">{title}</span>
      </CatalogBreadcrumb>

      <article className={styles.article} lang={en ? "en" : "vi"}>
        <header className={styles.articleHeader}>
          <Link className={styles.kicker} href={collectionStoriesUrl}>{collection}</Link>
          <h1>{title}</h1>
          <p className={styles.tagline}>{tagline}</p>
        </header>

        <figure className={styles.articleImage}>
          {storyImage ? (
            <Image src={storyImage} alt={`Hũ nến ${title} trong không gian gợi lại câu chuyện`} fill preload sizes="(max-width: 1000px) 92vw, 928px" />
          ) : (
            <StoreImage src={product.images.find(image => image.kind === 'lifestyle')?.src ?? product.image} alt={t("Ảnh minh họa bối cảnh câu chuyện")} fill unoptimized preload sizes="(max-width: 1000px) 92vw, 928px" />
          )}
        </figure>

        <div className={styles.articleCopy}>
          {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>

        <div className={styles.articleActions}>
          <Link className="btn" href={`/product/${product.slug}`}>{t("Xem mẫu nến") + " "}<ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link className="text-link" href={collectionStoriesUrl}>{t("Khám phá thêm chuyện của hương")}</Link>
        </div>
      </article>
    </div>
  );
}
