'use client';

import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { collections, normalizeSearch, type SignatureProduct } from '@/lib/mien-huong';
import { scentFamilies, scentProfile } from '@/lib/scent-profile';
import { pricing } from '@/lib/pricing';
import { ProductCard } from './product-card';
import styles from './catalog.module.css';

export type CatalogFilters = {q?:string;collection?:string;family?:string;occasion?:string;max?:string};
type Props = {products:SignatureProduct[];initial?:CatalogFilters};

export function ShopCatalog({ products, initial }: Props) {
  const [query,setQuery] = useState(initial?.q??'');
  const [collection,setCollection] = useState(initial?.collection??'');
  const [family,setFamily] = useState(initial?.family??'');
  const [occasion,setOccasion] = useState(initial?.occasion??'');
  const [max,setMax] = useState(initial?.max??'');
  const [sort,setSort] = useState('default');
  const [onlyMini,setOnlyMini] = useState(false);
  const words = normalizeSearch(query).split(/\s+/).filter(Boolean);
  const filtered = products.filter(product => {
    const collectionName = collections.find(entry=>entry.slug===product.collection)?.name;
    const profile=scentProfile(product.slug);
    const search=normalizeSearch([product.name, product.scent, profile.family, product.description, collectionName,...product.notes].join(' '));
    return (!collection||collection===product.collection)&&(!family||profile.family===family)&&
      (!occasion||occasion==='self'||profile.gift)&&(!max||product.price<=Number(max))&&
      (!onlyMini||product.mini)&&words.every(word=>search.includes(word));
  });
  if(sort==='low')filtered.sort((a,b)=>a.price-b.price);
  if(sort==='high')filtered.sort((a,b)=>b.price-a.price);
  if(sort==='name')filtered.sort((a,b)=>a.name.localeCompare(b.name,'vi'));
  function reset(){setQuery('');setCollection('');setFamily('');setOccasion('');setMax('');setSort('default');setOnlyMini(false)}
  return <>
    <div id="tim-kiem" className={styles.filters+' v2-catalog-filters'}>
      <label><span>Tìm nến hoặc mùi hương</span><span className={styles.searchField}><Search size={17} aria-hidden="true"/><input type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Ví dụ: bồ kết"/></span></label>
      <label><span>Bộ sưu tập</span><select value={collection} onChange={event=>setCollection(event.target.value)}><option value="">Tất cả</option>{collections.map(item=><option key={item.slug} value={item.slug}>{item.name}</option>)}</select></label>
      <label><span>Nhóm mùi</span><select value={family} onChange={event=>setFamily(event.target.value)}><option value="">Tất cả</option>{scentFamilies.map(item=><option key={item}>{item}</option>)}</select></label>
      <label><span>Mục đích</span><select value={occasion} onChange={event=>setOccasion(event.target.value)}><option value="">Tất cả</option><option value="gift">Tặng quà</option><option value="self">Dùng cho mình</option></select></label>
      <label><span>Khoảng giá</span><select value={max} onChange={event=>setMax(event.target.value)}><option value="">Mọi mức giá</option><option value={pricing.signature-1}>Dưới 215.000 ₫</option><option value={pricing.signature}>Đến 215.000 ₫</option><option value="300000">Đến 300.000 ₫</option></select></label>
      <label><span>Sắp xếp</span><select value={sort} onChange={event=>setSort(event.target.value)}><option value="default">Theo bộ sưu tập</option><option value="low">Giá tăng dần</option><option value="high">Giá giảm dần</option><option value="name">Theo tên A–Z</option></select></label>
    </div>
    <div className={styles.filtersFooter}><p role="status">{filtered.length} sản phẩm</p>
      <label className={styles.checkLabel}><input type="checkbox" checked={onlyMini} onChange={event=>setOnlyMini(event.target.checked)}/> Có mẫu thử</label>
      <button type="button" className={styles.reset} onClick={reset}><X size={15} aria-hidden="true"/> Xóa bộ lọc</button>
    </div>
    {filtered.length ? <div className={styles.productGrid+' v2-product-grid'}>{filtered.map(product=><ProductCard key={product.slug} product={product}/>)}</div> : <div className="empty-state"><p>Chưa có sản phẩm phù hợp.</p><button className="text-link" onClick={reset}>Xóa bộ lọc</button></div>}
  </>;
}
