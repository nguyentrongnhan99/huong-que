'use client';

import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { collections, normalizeSearch, type SignatureProduct } from '@/lib/mien-huong';
import { ProductCard } from './product-card';
import styles from './catalog.module.css';

const sortOptions = [
  ['default', 'Thứ tự bộ sưu tập'],
  ['low', 'Giá thấp đến cao'],
  ['high', 'Giá cao đến thấp'],
] as const;

export function ShopCatalog({ products, initialQuery = '', initialCollection = '' }: { products: SignatureProduct[]; initialQuery?: string; initialCollection?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [collection, setCollection] = useState(initialCollection);
  const [sort, setSort] = useState<string>('default');
  const [onlyMini, setOnlyMini] = useState(false);
  const words = normalizeSearch(query).split(/\s+/).filter(Boolean);
  const filtered = products.filter(product => {
    const collectionName = collections.find(entry => entry.slug === product.collection)?.name;
    const match = normalizeSearch([product.name, product.scent, product.description, collectionName, ...product.notes].join(' '));
    return (!collection || collection === product.collection) && (!onlyMini || product.mini) && words.every(word => match.includes(word));
  });
  if (sort === 'low') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'high') filtered.sort((a, b) => b.price - a.price);
  const hasFilters = Boolean(query || collection || onlyMini || sort !== 'default');

  return (
    <>
      <div id="tim-kiem" className={styles.filters}>
        <label><span>Tìm nến hoặc mùi hương</span><span className={styles.searchField}><Search size={17} aria-hidden="true" /><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Ví dụ: bồ kết, trà sen…" /></span></label>
        <label><span>Bộ sưu tập</span><select value={collection} onChange={event => setCollection(event.target.value)}><option value="">Tất cả bộ sưu tập</option>{collections.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select></label>
        <label><span>Sắp xếp</span><select value={sort} onChange={event => setSort(event.target.value)}>{sortOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      </div>
      <div className={styles.filtersFooter}>
        <p role="status">{filtered.length} sản phẩm</p>
        <label className={styles.checkLabel}><input type="checkbox" checked={onlyMini} onChange={event => setOnlyMini(event.target.checked)} /> Có mùi trong bộ Chạm Hương</label>
        {hasFilters && <button type="button" className={styles.reset} onClick={() => { setQuery(''); setCollection(''); setSort('default'); setOnlyMini(false); }}><X size={15} aria-hidden="true" /> Xóa bộ lọc</button>}
      </div>
      {filtered.length > 0 ? <div className={styles.productGrid}>{filtered.map(product => <ProductCard key={product.slug} product={product} />)}</div> : <div className="empty-state">Chưa tìm thấy mùi phù hợp. Thử đổi từ khóa hoặc bộ sưu tập nhé.</div>}
    </>
  );
}
