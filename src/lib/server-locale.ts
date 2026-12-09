import { headers } from 'next/headers';
import { permanentRedirect, redirect } from 'next/navigation';
import { localePath, type Locale } from './locale';
import { translator } from './ui-text';

export async function getLocale(): Promise<Locale> {
  return (await headers()).get('x-mien-language') === 'en' ? 'en' : 'vi';
}

export async function serverText() {
  return translator(await getLocale());
}

export async function localeRedirect(href: string): Promise<never> {
  redirect(localePath(href, await getLocale()));
}

export async function localePermanentRedirect(href: string): Promise<never> {
  permanentRedirect(localePath(href, await getLocale()));
}
