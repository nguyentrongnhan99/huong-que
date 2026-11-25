'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { FormEvent } from 'react';

export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const isLogin = mode === 'login';

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const payload = {
      name: String(data.get('name') || ''),
      email: String(data.get('email') || ''),
      password: String(data.get('password') || ''),
    };
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) {
        setMessage(response.status >= 500 ? 'Chưa thể xử lý yêu cầu. Vui lòng thử lại sau.' : result.error || 'Kiểm tra thông tin và thử lại.');
        return;
      }
      window.dispatchEvent(new Event('auth-updated'));
      router.push(result.user?.isAdmin ? '/admin' : '/account');
      router.refresh();
    } catch {
      setMessage('Chưa thể kết nối. Vui lòng thử lại sau.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="auth-card">
      <span className="eyebrow-light">MIÊN HƯƠNG · TÀI KHOẢN</span>
      <h1>{isLogin ? 'Mừng bạn trở lại' : 'Tạo tài khoản'}</h1>
      <p>{isLogin ? 'Đăng nhập để xem các đơn hàng của bạn.' : 'Tạo tài khoản để xem lại thông tin đơn hàng.'}</p>
      <form onSubmit={submit} className="form-stack">
        {!isLogin && <label>Tên của bạn<input name="name" autoComplete="name" minLength={2} maxLength={120} required /></label>}
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Mật khẩu<input name="password" type="password" minLength={8} autoComplete={isLogin ? 'current-password' : 'new-password'} required /></label>
        <button className="btn" disabled={busy}>{busy ? 'Đang xử lý…' : isLogin ? 'Đăng nhập' : 'Đăng ký'}</button>
      </form>
      {message && <p className="notice" role="status">{message}</p>}
      <div className="auth-switch">
        {isLogin ? <>Chưa có tài khoản? <Link href="/auth/register">Đăng ký</Link></> : <>Đã có tài khoản? <Link href="/auth/login">Đăng nhập</Link></>}
      </div>
    </section>
  );
}
