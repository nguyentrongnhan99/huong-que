import { serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import { DiscoveryBuilder } from '@/components/discovery-builder';
import { DiscoveryPhoto } from '@/components/discovery-photo';
import { allProducts, listedProducts } from '@/lib/mien-huong';
import Image from 'next/image';
import { toSampleSlug } from '@/lib/studio';
import styles from './discovery-hero.module.css';

export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return { title: t('Chạm Hương · Bộ thử mùi') };
}

export default async function DiscoveryPage({ searchParams }: { searchParams: Promise<{scent?:string;scents?:string;edit?:string}> }) {
  const t = await serverText();
  const query = await searchParams;
  const scents = (query.edit ? allProducts : listedProducts).filter(product => product.available && product.mini);
  const availableSlugs = listedProducts.filter(product => product.available && product.mini).map(product => product.slug);
  const requested = (typeof query.scents==='string' ? query.scents : typeof query.scent==='string'? query.scent : '').slice(0,400).split(',').filter(Boolean);
  const initial = [...new Set(requested.map(id => availableSlugs.includes(id) ? id : toSampleSlug(id))
    .filter((id): id is string => !!id && availableSlugs.includes(id)))].slice(0,3);
  return <>
    <section className={styles.hero} aria-labelledby="discovery-heading">
      <DiscoveryPhoto className={styles.background} alt="" preload />
      <div className={`container ${styles.content}`}>
        <Image className={styles.wordmark} src="/mien-huong/brand/cham-wordmark.webp" alt={t("Chạm Hương")} width={760} height={196} unoptimized />
        <h1 id="discovery-heading">{t("Chưa biết bắt đầu từ mùi hương nào?")}</h1>
        <p>{t("Ba cây nến sáp trắng 20g, ba mùi hương để bạn khám phá.")}</p>
        <a className="btn" href="#chon-mui">{t("Khám phá ngay")}</a>
      </div>
    </section>
    <section className="container section"><DiscoveryBuilder key={initial.join(',')} scents={scents} availableSlugs={availableSlugs} initial={initial} missing={requested.length>initial.length} editId={typeof query.edit==='string'?query.edit:undefined}/></section>
  </>;
}
