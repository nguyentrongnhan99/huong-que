import styles from './account.module.css';

export function AccountAvatar({ name, email }: { name: string; email: string }) {
  const initial = Array.from(name.trim() || email.trim())[0]?.toLocaleUpperCase('vi') ?? 'M';
  return <span className={styles.avatar} aria-hidden="true">{initial}</span>;
}
