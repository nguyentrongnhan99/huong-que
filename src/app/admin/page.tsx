import { serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import { LocaleLink as Link } from '@/components/locale-provider';
import { localeRedirect as redirect } from '@/lib/server-locale';
import { AdminDashboard } from '@/components/admin-dashboard';
import { readSession } from '@/lib/auth';

export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return { title: t('Quản trị'), robots: { index: false } };
}

export default async function Admin() {
  const t = await serverText();
  const user = await readSession();
  if (!user) return redirect('/auth/login');
  if (!user.isAdmin) return <section className="container section commerce-narrow">
    <div className="commerce-panel form-stack">
      <h1>{t("Trang quản trị")}</h1>
      <p>{t("Khu vực này dành cho tài khoản đã được cấp quyền quản trị.")}</p>
      <Link className="text-link" href="/account">{t("Về tài khoản của tôi")}</Link>
    </div>
  </section>;
  return <AdminDashboard />;
}
