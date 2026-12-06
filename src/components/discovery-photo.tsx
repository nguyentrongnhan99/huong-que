import Image from 'next/image';
import styles from './discovery-photo.module.css';

export function DiscoveryPhoto({ alt, className, preload = false }: { alt: string; className: string; preload?: boolean }) {
  return <div className={`${className} ${styles.frame}`}>
    <Image className={styles.image} src="/mien-huong/discovery/sample-set.webp" alt={alt}
      width={1200} height={896} unoptimized preload={preload} />
  </div>;
}
