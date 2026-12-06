import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AuthForm } from '@/components/auth-form';
import { readSession } from '@/lib/auth';

export const metadata: Metadata = { title: 'Đăng ký', robots: { index: false } };

export default async function Register() {
  const user = await readSession();
  if (user) redirect(user.isAdmin ? '/admin' : '/account');
  return <AuthForm mode="register" />;
}
