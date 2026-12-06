import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AdminDashboard } from '@/components/admin-dashboard';
import { readSession } from '@/lib/auth';

export const metadata: Metadata = { title: 'Quản trị', robots: { index: false } };

export default async function Admin() {
  const user = await readSession();
  if (!user) redirect('/auth/login');
  if (!user.isAdmin) return <section className="container section commerce-narrow">
    <div className="commerce-panel form-stack">
      <h1>Trang quản trị</h1>
      <p>Khu vực này dành cho tài khoản đã được cấp quyền quản trị.</p>
      <Link className="text-link" href="/account">Về tài khoản của tôi</Link>
    </div>
  </section>;
  return <AdminDashboard />;
}
