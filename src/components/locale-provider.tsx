'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createContext, useContext, type ComponentProps, type ReactNode } from 'react';
import { localePath, type Locale } from '@/lib/locale';
import { translator } from '@/lib/ui-text';

const LocaleContext = createContext<Locale>('vi');
export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() { return useContext(LocaleContext); }
export function useText() { return translator(useLocale()); }

export function LocaleLink({ href, ...props }: ComponentProps<typeof Link>) {
  const locale = useLocale();
  return <Link href={typeof href === 'string' ? localePath(href, locale) : href} {...props} />;
}

export function useLocaleRouter() {
  const router = useRouter();
  const locale = useLocale();
  return {
    ...router,
    push: (href: string, options?: Parameters<typeof router.push>[1]) => router.push(localePath(href, locale), options),
    replace: (href: string, options?: Parameters<typeof router.replace>[1]) => router.replace(localePath(href, locale), options),
  };
}
