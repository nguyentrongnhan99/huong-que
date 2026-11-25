import Link from 'next/link';

export function MienWordmark() {
  return (
    <Link href="/" className="mh-wordmark" aria-label="Miên Hương, trang chủ">
      <span className="mh-mark" aria-hidden="true">MH</span>
      <span>Miên Hương</span>
    </Link>
  );
}
