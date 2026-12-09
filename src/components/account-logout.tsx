'use client';

import { useText } from '@/components/locale-provider';
import { useRef, useState } from 'react';
import { useLocaleRouter as useRouter } from '@/components/locale-provider';
import { LogOut } from 'lucide-react';
import { setClientSession } from '@/lib/client-session';

export function AccountLogout({ className = 'option', english = false }: { className?: string; english?: boolean }) {
  const t = useText();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const pending = useRef(false);

  async function logout() {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setFailed(false);
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' });
      if (!response.ok) throw new Error('Logout failed');
      setClientSession(null);
      router.replace('/auth/login?da-dang-xuat=1');
      router.refresh();
    } catch {
      setFailed(true);
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  return (
    <div>
      <button className={className} type="button" disabled={busy} onClick={logout}>
        <LogOut size={17} aria-hidden="true" />
        {english ? (busy ? 'Signing out…' : 'Sign out') : (busy ? 'Đang đăng xuất…' : 'Đăng xuất')}
      </button>
      {failed && <p role="alert">{english ? 'Could not sign out. Try again.' : t("Chưa đăng xuất được. Mời bạn thử lại.")}</p>}
    </div>
  );
}
