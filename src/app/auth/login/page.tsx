import { serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import { localeRedirect as redirect } from '@/lib/server-locale';
import { AuthForm } from '@/components/auth-form';
import { readSession } from '@/lib/auth';

export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return { title: t('Đăng nhập'), robots: { index: false } };
}

export default async function Login({ searchParams }: { searchParams: Promise<{ 'da-dang-xuat'?: string }> }) {
  const [user, params] = await Promise.all([readSession(), searchParams]);
  if (user) await redirect(user.isAdmin ? '/admin' : '/account');
  return <AuthForm mode="login" signedOut={params['da-dang-xuat'] === '1'} />;
}
