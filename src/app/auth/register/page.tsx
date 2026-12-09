import { serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import { localeRedirect as redirect } from '@/lib/server-locale';
import { AuthForm } from '@/components/auth-form';
import { readSession } from '@/lib/auth';

export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return { title: t('Đăng ký'), robots: { index: false } };
}

export default async function Register() {
  const user = await readSession();
  if (user) await redirect(user.isAdmin ? '/admin' : '/account');
  return <AuthForm mode="register" />;
}
