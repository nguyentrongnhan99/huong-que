'use client';

import { useText } from '@/components/locale-provider';
import Image from 'next/image';
import { LocaleLink as Link } from '@/components/locale-provider';
import { Eye, EyeOff } from 'lucide-react';
import { useLocaleRouter as useRouter } from '@/components/locale-provider';
import { useRef, useState, type FormEvent } from 'react';
import { setClientSession } from '@/lib/client-session';
import styles from './account.module.css';

function PasswordField({ name, label, registering, invalid }: { name: string; label: string; registering: boolean; invalid?: boolean }) {
  const [visible, setVisible] = useState(false);
  return <div className={styles.passwordField}>
    <label htmlFor={name}>{label}</label>
    <div className={styles.passwordControl}>
      <input id={name} name={name} type={visible ? 'text' : 'password'}
        autoComplete={registering ? 'new-password' : 'current-password'}
        minLength={registering ? 8 : undefined} required aria-invalid={invalid || undefined}
        aria-describedby={invalid ? 'auth-error' : registering && name === 'password' ? 'auth-password-hint' : undefined} />
      <button type="button" aria-controls={name} aria-label={(visible ? 'Ẩn ' : 'Hiện ') + label.toLocaleLowerCase('vi')}
        aria-pressed={visible} onClick={() => setVisible(value => !value)}>
        {visible ? <EyeOff size={19} aria-hidden="true" /> : <Eye size={19} aria-hidden="true" />}
      </button>
    </div>
  </div>;
}

export function AuthForm({ mode, signedOut = false }: { mode: 'login' | 'register'; signedOut?: boolean }) {
  const t = useText();
  const [error, setError] = useState<{ message: string; mismatch?: boolean }>();
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const router = useRouter();
  const isLogin = mode === 'login';

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      password: String(data.get('password') || ''),
    };
    if (!isLogin && payload.password !== data.get('confirmPassword')) {
      setError({ message: 'Hai mật khẩu chưa khớp. Bạn kiểm tra lại nhé.', mismatch: true });
      (form.elements.namedItem('confirmPassword') as HTMLInputElement | null)?.focus();
      return;
    }

    pending.current = true;
    setBusy(true);
    setError(undefined);
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok || !result.user) {
        setError({ message: response.status >= 500 ? 'Chưa thể xử lý yêu cầu. Vui lòng thử lại sau.' : result.error || 'Kiểm tra thông tin và thử lại.' });
        return;
      }
      setClientSession(result.user);
      router.replace(result.user.isAdmin ? '/admin' : '/account');
      router.refresh();
    } catch {
      setError({ message: 'Chưa thể kết nối. Vui lòng thử lại sau.' });
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  return <section className={styles.authLayout} aria-labelledby="auth-title">
    <div className={styles.authPhoto}>
      <Image src="/mien-huong/brand/studio-photo.webp" alt={t("Nến Miên Hương trong hũ gốm men lam")} fill unoptimized preload
        sizes="(max-width: 720px) 100vw, 480px" />
    </div>
    <div className={styles.authPanel}>
      <nav className={styles.authNav} aria-label={t("Truy cập tài khoản")}>
        <Link href="/auth/login" aria-current={isLogin ? 'page' : undefined}>{t("Đăng nhập")}</Link>
        <Link href="/auth/register" aria-current={!isLogin ? 'page' : undefined}>{t("Đăng ký")}</Link>
      </nav>
      <h1 id="auth-title">{isLogin ? t("Mừng bạn trở lại") : t("Tạo tài khoản")}</h1>
      <p>{isLogin ? t("Đăng nhập để xem lại đơn hàng và thiết kế của bạn.") : t("Tạo tài khoản để theo dõi đơn hàng tại Miên Hương.")}</p>
      {signedOut && !error && <p className={styles.authSuccess} role="status">{t("Bạn đã đăng xuất thành công.")}</p>}
      <form className={styles.authForm} onSubmit={submit} onChange={() => { if (error) setError(undefined); }}>
        <fieldset disabled={busy}>
          {!isLogin && <label htmlFor="auth-name">{t("Họ và tên")}<input id="auth-name" name="name" autoComplete="name" minLength={2} maxLength={120} required /></label>}
          <label htmlFor="auth-email">Email<input id="auth-email" name="email" type="email" autoComplete="username" maxLength={254} required /></label>
          <PasswordField name="password" label="Mật khẩu" registering={!isLogin} />
          {!isLogin && <>
            <small id="auth-password-hint">{t("Mật khẩu có ít nhất 8 ký tự.")}</small>
            <PasswordField name="confirmPassword" label="Xác nhận mật khẩu" registering invalid={error?.mismatch} />
          </>}
          {error && <p className={styles.authError} id="auth-error" role="alert">{error.message}</p>}
          <button className="btn" type="submit">{busy ? (isLogin ? 'Đang đăng nhập…' : 'Đang tạo tài khoản…') : (isLogin ? 'Đăng nhập' : 'Tạo tài khoản')}</button>
        </fieldset>
      </form>
    </div>
  </section>;
}
