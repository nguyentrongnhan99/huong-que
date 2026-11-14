import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export const metadata: Metadata = { title: { default: 'Hương Quê — Nến thơm mang mùi ký ức Việt', template: '%s | Hương Quê' }, description: 'Nến thơm thủ công trong hũ gốm Bát Tràng. Tự tạo một món quà mang mùi hương và câu chuyện của riêng bạn.' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body><SiteHeader/><main>{children}</main><SiteFooter/></body></html>;
}
