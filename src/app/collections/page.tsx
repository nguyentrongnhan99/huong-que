import { serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import Image from 'next/image';
import { LocaleLink as Link } from '@/components/locale-provider';
import { CollectionCard } from '@/components/collection-card';
import { ShopCatalog, type CatalogFilters } from '@/components/shop-catalog';
import { collections, listedProducts, originalProducts } from '@/lib/mien-huong';
import { catalogFamilies } from '@/lib/scent-profile';
import styles from '@/components/catalog.module.css';

export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return { title: t('Gửi Hương'), description: t('Khám phá nến nguyên bản và các bộ sưu tập Miên Hương.') };
}

export default async function CollectionsPage({searchParams}:{searchParams:Promise<CatalogFilters & {view?: string}>}) {
  const t = await serverText();
  const query = await searchParams;
  const view = query.view === 'original' ? 'original' : query.view === 'search' || query.q || query.family || query.collection ? 'search' : 'collections';
  const initial: CatalogFilters = {
    q: typeof query.q === 'string' ? query.q.slice(0, 120) : '',
    collection: view === 'search' && collections.some(item => item.slug === query.collection) ? query.collection : '',
    family: catalogFamilies.some(item => item === query.family) ? query.family : '',
  };
  return <>
    <section className="page-hero"><h1><Image className={styles.catalogWordmark} src="/mien-huong/brand/gui-wordmark.webp" alt={t("Gửi Hương")} width={760} height={215} unoptimized /></h1><p>{t("Nến thơm nguyên bản và những hương phối sẵn từ bốn miền ký ức.")}</p></section>
    <section className="container section">
      <nav className="feedback-tabs" aria-label={t("Danh mục Gửi Hương")}>
        <Link href="/collections?view=original" aria-current={view === 'original' ? 'page' : undefined}>{t("Mùi nguyên bản")}</Link>
        <Link href="/collections" aria-current={view === 'collections' ? 'page' : undefined}>{t("Bộ sưu tập")}</Link>
      </nav>
      {view === 'collections' ? <div className={styles.collectionGrid} aria-label={t("Các bộ sưu tập")}>
        {collections.map(collection => <CollectionCard key={collection.slug} collection={collection} />)}
      </div> : <>
        {view === 'search' && <h2 className={styles.searchHeading}>{t("Tìm kiếm sản phẩm")}</h2>}
        <ShopCatalog key={JSON.stringify([view, initial])} products={view === 'original' ? originalProducts : listedProducts} initial={initial} />
      </>}
    </section>
  </>;
}
