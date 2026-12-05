import Image from 'next/image';
import Link from 'next/link';

export function MienWordmark() {
  return (
    <Link href="/" className="mh-wordmark" aria-label="Miên Hương, trang chủ">
      <Image className="feedback-wordmark" src="/mien-huong/logo.webp" alt="" width={94} height={51} unoptimized />
    </Link>
  );
}
