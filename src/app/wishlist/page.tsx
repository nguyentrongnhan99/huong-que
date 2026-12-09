import { localeRedirect as redirect } from '@/lib/server-locale';

export default async function WishlistPage() {
  await redirect('/collections');
}
