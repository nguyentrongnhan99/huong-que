import type { Metadata } from 'next';
import '@fontsource-variable/lora';
import '@fontsource-variable/lora/wght-italic.css';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/500.css';
import '@fontsource/be-vietnam-pro/600.css';
import './globals.css';
import './mien-huong.css';
import './mien-huong-v2.css';
import './feedback.css';
import './brand.css';
import { SupportWidget } from '@/components/support-widget';
import {CartDrawer} from '@/components/cart-drawer';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { LocaleProvider } from '@/components/locale-provider';
import { getLocale } from '@/lib/server-locale';

const description = 'Khám phá những mùi hương thân thuộc, chọn nến từ các bộ sưu tập hoặc dệt nên một cây nến mang ký ức của riêng bạn.';

export async function generateMetadata(): Promise<Metadata> {
  const en = (await getLocale()) === 'en';
  const summary = en ? 'Discover a familiar fragrance or make a candle that holds a memory of your own.' : description;
  return {
  title: { default: en ? 'Miên Hương | Vietnamese memories, woven in scent' : 'Miên Hương | Gói hồn Việt, dệt miền ký ức', template: '%s | Miên Hương' },
  description: summary,
  applicationName: 'Miên Hương',
  openGraph: { type: 'website', locale: en ? 'en' : 'vi_VN', siteName: 'Miên Hương', title: 'Miên Hương', description: summary },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  const socialUrl = process.env.MIEN_HUONG_SOCIAL_URL?.trim();
  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body>
        <LocaleProvider locale={locale}>
        <a className="mh-skip" href="#noi-dung">{locale === 'en' ? 'Skip to content' : 'Chuyển đến nội dung'}</a>
        <SiteHeader />
        <CartDrawer />
        <main id="noi-dung">{children}</main>
        <SupportWidget />
        <SiteFooter socialUrl={socialUrl?.startsWith('https://') ? socialUrl : undefined} />
        </LocaleProvider>
      </body>
    </html>
  );
}
