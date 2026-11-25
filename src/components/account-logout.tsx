'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function AccountLogout() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function logout() {
    setBusy(true);
    setFailed(false);
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' });
      if (!response.ok) throw new Error('Logout failed');
      router.refresh();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button className="text-link" type="button" disabled={busy} onClick={logout}>{busy ? 'Đang đăng xuất…' : 'Đăng xuất'}</button>
      {failed && <p role="alert">Chưa đăng xuất được. Mời bạn thử lại.</p>}
    </div>
  );
}
