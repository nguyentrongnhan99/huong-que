import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AuthForm } from '@/components/auth-form';
import { readSession } from '@/lib/auth';

export const metadata: Metadata = { title: 'Đăng nhập', robots: { index: false } };

export default async function Login({ searchParams }: { searchParams: Promise<{ 'da-dang-xuat'?: string }> }) {
  const [user, params] = await Promise.all([readSession(), searchParams]);
  if (user) redirect(user.isAdmin ? '/admin' : '/account');
  return <AuthForm mode="login" signedOut={params['da-dang-xuat'] === '1'} />;
}
