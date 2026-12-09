'use client';

import { LocaleLink as Link, useLocale } from './locale-provider';
import { usePathname } from 'next/navigation';
import { basePath, localePath } from '@/lib/locale';
import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useClientSession } from '@/lib/client-session';
import { useCart } from '@/lib/use-cart';
import { MienWordmark } from './mien-wordmark';
import { HeaderAccount } from './header-account';

const routes = [
  ['Trang chủ', '/', 'Home'],
  ['Về Miên Hương', '/about', 'About'],
  ['Chạm Hương', '/cham-huong', 'Discovery set'],
  ['Gửi Hương', '/collections', 'Shop'],
  ['Dệt Hương', '/studio', 'Design a candle'],
  ['Chuyện của Hương', '/stories', 'Stories'],
  ['Hỗ trợ', '/support', 'Support'],
] as const;

export function SiteHeader() {
  const pathname = basePath(usePathname());
  const cart = useCart();
  const user = useClientSession();
  const count = cart?.reduce((sum,item)=>sum+item.quantity,0) ?? 0;
  const [openedOn, setOpenedOn] = useState('');
  const open = openedOn===pathname;
  const english = useLocale() === 'en';
  const targetLocale = english ? 'vi' : 'en';
  const close = () => setOpenedOn('');
  const navLinks = routes.map(([label, href, englishLabel]) => (
    <Link
      key={href}
      href={href === '/about' ? '/about#cau-chuyen-thuong-hieu' : href}
      aria-current={pathname === href || href !== '/' && pathname.startsWith(href + '/') ||
        href === '/collections' && ['/product', '/shop'].some(path => pathname === path || pathname.startsWith(path + '/')) ? 'page' : undefined}
      onClick={close}
    >
      {english ? englishLabel : label}
    </Link>
  ));

  return (
    <div className="mh-header-wrap feedback-header">
      <header className="mh-header" onKeyDown={event=>{if(event.key==='Escape') close()}}>
        <div className="mh-header-inner">
          <button type="button" className="mh-icon-action mh-menu-button" aria-expanded={open} aria-controls="mh-mobile-nav"
            aria-label={english?'Menu':open?'Đóng danh mục':'Mở danh mục'} onClick={()=>setOpenedOn(open?'':pathname)}>
            {open?<X size={22}/>:<Menu size={22}/>}
          </button>
          <MienWordmark/>
          <nav className="mh-main-nav" aria-label={english?'Main navigation':'Điều hướng chính'}>{navLinks}</nav>
          <div className="mh-tools">
            <a className="feedback-language" href={localePath(pathname, targetLocale)} lang={targetLocale}
              aria-label={english?'Tiếng Việt':'English'} title={english?'Tiếng Việt':'English'}
              onClick={event => {
                if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                window.location.assign(localePath(window.location.pathname, targetLocale) + window.location.search + window.location.hash);
              }}>{english?'VIE':'ENG'}</a>
            <Link className="mh-icon-action" href="/collections?view=search#tim-kiem" aria-label={english?'Search':'Tìm kiếm sản phẩm'} onClick={close}><Search size={19}/></Link>
            <HeaderAccount key={pathname} user={user} english={english} onOpen={close} />
            <Link className="mh-icon-action mh-bag" href="/cart" aria-label={english?'Cart':count?`Giỏ hàng, ${count} sản phẩm`:'Giỏ hàng'} onClick={close}>
              <ShoppingBag size={19}/>{!!count && <span aria-hidden="true">{count>99?'99+':count}</span>}
            </Link>
            <Link className="btn feedback-header-cta" href="/studio#bat-dau" onClick={close}>{english?'Design now':'Thiết kế ngay'}</Link>
          </div>
        </div>
        <nav id="mh-mobile-nav" className="mh-mobile-nav" aria-label={english?'Mobile navigation':'Điều hướng trên điện thoại'} hidden={!open}>
          {navLinks}
          {user !== undefined && <Link href={user ? '/account' : '/auth/login'} onClick={close}>
            {user ? (english ? 'My account' : 'Tài khoản của tôi') : (english ? 'Sign in' : 'Đăng nhập')}
          </Link>}
          <Link href="/studio#bat-dau" onClick={close}>{english?'Design now':'Thiết kế ngay'}</Link>
        </nav>
      </header>
    </div>
  );
}
