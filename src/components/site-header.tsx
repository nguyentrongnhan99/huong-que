'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { getCart } from '@/lib/cart';
import { MienWordmark } from './mien-wordmark';

const routes = [
  ['Cửa hàng', '/shop'],
  ['Bộ sưu tập', '/collections'],
  ['Chạm Hương', '/discovery'],
  ['Dệt Hương', '/customize'],
  ['Chuyện của hương', '/scents'],
  ['Về Miên Hương', '/about'],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const updateCart = () => setCount(getCart().reduce((sum, item) => sum + item.quantity, 0));
    updateCart();
    window.addEventListener('cart-updated', updateCart);
    window.addEventListener('storage', updateCart);
    return () => {
      window.removeEventListener('cart-updated', updateCart);
      window.removeEventListener('storage', updateCart);
    };
  }, []);

  const navLinks = routes.map(([label, href]) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname === href || pathname.startsWith(href + '/') ? 'page' : undefined}
      onClick={() => setOpen(false)}
    >
      {label}
    </Link>
  ));

  return (
    <div className="mh-header-wrap">
      <p className="mh-announcement">Gói hồn Việt, dệt miền ký ức</p>
      <header className="mh-header" onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false); }}>
        <div className="mh-header-inner">
          <button
            type="button"
            className="mh-icon-action mh-menu-button"
            aria-expanded={open}
            aria-controls="mh-mobile-nav"
            aria-label={open ? 'Đóng danh mục' : 'Mở danh mục'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
          <MienWordmark />
          <nav className="mh-main-nav" aria-label="Điều hướng chính">
            {navLinks}
          </nav>
          <div className="mh-tools">
            <Link className="mh-icon-action" href="/shop#tim-kiem" aria-label="Tìm kiếm sản phẩm" title="Tìm kiếm" onClick={() => setOpen(false)}>
              <Search size={20} />
            </Link>
            <Link className="mh-icon-action mh-account-action" href="/account" aria-label="Tài khoản" title="Tài khoản" onClick={() => setOpen(false)}>
              <UserRound size={19} />
            </Link>
            <Link className="mh-icon-action mh-bag" href="/cart" aria-label={count ? `Giỏ hàng, ${count} sản phẩm` : 'Giỏ hàng'} title="Giỏ hàng" onClick={() => setOpen(false)}>
              <ShoppingBag size={20} />
              {!!count && <span aria-hidden="true">{count > 99 ? '99+' : count}</span>}
            </Link>
          </div>
        </div>
        <nav id="mh-mobile-nav" className="mh-mobile-nav" aria-label="Điều hướng trên điện thoại" hidden={!open}>
          {navLinks}
          <Link href="/account" onClick={() => setOpen(false)}>Tài khoản</Link>
        </nav>
      </header>
    </div>
  );
}
