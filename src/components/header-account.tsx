'use client';

import { useText } from '@/components/locale-provider';
import { LocaleLink as Link } from '@/components/locale-provider';
import { LayoutDashboard, UserRound } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import type { SessionUser } from '@/lib/auth';
import { AccountAvatar } from './account-avatar';
import { AccountLogout } from './account-logout';
import styles from './account.module.css';

export function HeaderAccount({ user, english, onOpen }: { user: SessionUser | null | undefined; english: boolean; onOpen: () => void }) {
  const t = useText();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open || !user) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open, user]);

  if (user === undefined) return <span className={styles.avatarPlaceholder} aria-hidden="true" />;

  if (!user) return <Link href="/auth/login" className="mh-icon-action mh-account-action" aria-label={english ? 'Sign in' : t("Đăng nhập")} onClick={onOpen}>
    <UserRound size={19} aria-hidden="true" /><span>{english ? 'Sign in' : t("Đăng nhập")}</span>
  </Link>;

  const name = user.name.trim() || user.email;
  return <div className={styles.headerAccount} ref={root}
    onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}
    onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        event.stopPropagation();
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
    <button type="button" ref={trigger} className={`mh-icon-action ${styles.avatarButton}`} aria-label={english ? 'Account menu' : 'Menu tài khoản'}
      aria-expanded={open} aria-controls={id} onClick={() => { onOpen(); setOpen(value => !value); }}>
      <AccountAvatar name={user.name} email={user.email} />
    </button>
    <div id={id} className={styles.accountMenu} hidden={!open}>
      <div className={styles.menuIdentity}><strong>{name}</strong><span>{user.email}</span></div>
      <nav aria-label={english ? 'Account links' : 'Liên kết tài khoản'}>
        <Link href="/account" onClick={() => setOpen(false)}><UserRound size={17} aria-hidden="true" />{english ? 'My account' : t("Tài khoản của tôi")}</Link>
        {user.isAdmin && <Link href="/admin" onClick={() => setOpen(false)}><LayoutDashboard size={17} aria-hidden="true" />{english ? 'Administration' : t("Quản trị")}</Link>}
      </nav>
      <AccountLogout className={styles.menuLogout} english={english} />
    </div>
  </div>;
}
