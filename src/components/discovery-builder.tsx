'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Check, Plus, ShoppingBag, X } from 'lucide-react';
import { formatPrice } from '@/lib/data';
import { addToCart } from '@/lib/cart';
import { discoveryPrice } from '@/lib/discovery';

type Scent = { slug: string; name: string; description: string; image: string };

export function DiscoveryBuilder({ scents, initial }: { scents: Scent[]; initial: string[] }) {
  const [selected, setSelected] = useState(initial);
  const [added, setAdded] = useState(false);

  function toggle(slug: string) {
    setAdded(false);
    setSelected(current => current.includes(slug) ? current.filter(item => item !== slug) : current.length < 3 ? [...current, slug] : current);
  }

  function add() {
    const chosen = selected.map(slug => scents.find(scent => scent.slug === slug)!);
    if (chosen.length !== 3) return;
    addToCart({
      id: 'discovery-' + [...selected].sort().join('-'),
      name: 'Chạm Hương',
      image: chosen[0].image,
      detail: '3 nến × 20 g · ' + chosen.map(scent => scent.name).join(' · '),
      price: discoveryPrice,
      selection: { kind: 'discovery', scents: selected },
    });
    setAdded(true);
  }

  return (
    <div className="discovery-layout">
      <div>
        <h2>Chọn ba mùi bạn muốn thử</h2>
        <div className="discovery-options">
          {scents.map(scent => {
            const picked = selected.includes(scent.slug);
            return (
              <button key={scent.slug} type="button" className="discovery-option" aria-pressed={picked} disabled={!picked && selected.length === 3} onClick={() => toggle(scent.slug)}>
                <span><strong>{scent.name}</strong><small>{scent.description}</small></span>
                {picked ? <Check size={18} aria-hidden /> : <Plus size={18} aria-hidden />}
              </button>
            );
          })}
        </div>
      </div>
      <aside className="commerce-panel discovery-summary">
        <h2>Bộ thử của bạn</h2>
        <p aria-live="polite">{selected.length}/3 mùi · Mỗi nến 20 g</p>
        <ol>
          {[0, 1, 2].map(index => {
            const scent = scents.find(item => item.slug === selected[index]);
            return <li key={index}><span>{scent?.name ?? 'Chưa chọn mùi'}</span>{scent && <button type="button" onClick={() => toggle(scent.slug)} aria-label={'Bỏ ' + scent.name}><X size={16} /></button>}</li>;
          })}
        </ol>
        <strong className="commerce-price">{formatPrice(discoveryPrice)}</strong>
        <button type="button" className="btn" disabled={selected.length !== 3} onClick={add}><ShoppingBag size={16} /> Thêm bộ thử vào giỏ</button>
        {added && <p role="status">Đã thêm bộ thử. <Link className="text-link" href="/cart">Xem giỏ hàng</Link></p>}
      </aside>
    </div>
  );
}
