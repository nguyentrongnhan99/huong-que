import Image from 'next/image';
import Link from 'next/link';

export function MienWordmark() {
  return (
    <Link href="/" className="mh-wordmark" aria-label="Miên Hương, trang chủ">
      <Image className="feedback-wordmark" src="/mien-huong/brand/wordmark.webp" alt="" width={760} height={413} unoptimized />
    </Link>
  );
}
