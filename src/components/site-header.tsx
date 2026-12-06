'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useClientSession } from '@/lib/client-session';
import { useCart } from '@/lib/use-cart';
import { MienWordmark } from './mien-wordmark';
import { HeaderAccount } from './header-account';

const routes = [
  ['Trang chủ', '/', 'Home', '/en'],
  ['Về Miên Hương', '/about', 'About', '/en#about'],
  ['Chạm Hương', '/cham-huong', 'Discovery set', '/en#discovery'],
  ['Gửi Hương', '/collections', 'Shop', '/en#collections'],
  ['Dệt Hương', '/studio', 'Design a candle', '/en#studio'],
  ['Chuyện của Hương', '/stories', 'Stories', '/en#stories'],
  ['Hỗ trợ', '/support', 'Support', '/en#support'],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const cart = useCart();
  const user = useClientSession();
  const count = cart?.reduce((sum,item)=>sum+item.quantity,0) ?? 0;
  const [openedOn, setOpenedOn] = useState('');
  const open = openedOn===pathname;
  const english = pathname === '/en';
  const close = () => setOpenedOn('');
  const navLinks = routes.map(([label, href, englishLabel, englishHref]) => (
    <Link
      key={href}
      href={english ? englishHref : href === '/about' ? '/about#cau-chuyen-thuong-hieu' : href}
      aria-current={!english && (pathname===href || href!=='/' && pathname.startsWith(href+'/')) ? 'page' : undefined}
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
            <Link className="feedback-language" href={english?'/':'/en'} lang={english?'vi':'en'} aria-label={english?'Tiếng Việt':'English'} title={english?'Tiếng Việt':'English'}>{english?'VIE':'ENG'}</Link>
            <Link className="mh-icon-action" href="/collections?view=search#tim-kiem" aria-label={english?'Search':'Tìm kiếm sản phẩm'} onClick={close}><Search size={19}/></Link>
            <HeaderAccount key={pathname} user={user} english={english} onOpen={close} />
            <Link className="mh-icon-action mh-bag" href="/cart" aria-label={english?'Cart':count?`Giỏ hàng, ${count} sản phẩm`:'Giỏ hàng'} onClick={close}>
              <ShoppingBag size={19}/>{!!count && <span aria-hidden="true">{count>99?'99+':count}</span>}
            </Link>
            <Link className="btn feedback-header-cta" href={english?'/en#studio':'/studio#bat-dau'} onClick={close}>{english?'Design now':'Thiết kế ngay'}</Link>
          </div>
        </div>
        <nav id="mh-mobile-nav" className="mh-mobile-nav" aria-label={english?'Mobile navigation':'Điều hướng trên điện thoại'} hidden={!open}>
          {navLinks}
          {user !== undefined && <Link href={user ? '/account' : '/auth/login'} onClick={close}>
            {user ? (english ? 'My account' : 'Tài khoản của tôi') : (english ? 'Sign in' : 'Đăng nhập')}
          </Link>}
          <Link href={english?'/en#studio':'/studio#bat-dau'} onClick={close}>{english?'Design now':'Thiết kế ngay'}</Link>
        </nav>
      </header>
    </div>
  );
}
