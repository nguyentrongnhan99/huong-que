'use client';

import { useText } from '@/components/locale-provider';
import Image from 'next/image';
import { LocaleLink as Link } from '@/components/locale-provider';

export function MienWordmark() {
  const t = useText();
  return (
    <Link href="/" className="mh-wordmark" aria-label={t("Miên Hương, trang chủ")}>
      <Image className="feedback-wordmark" src="/mien-huong/brand/wordmark.webp" alt="" width={760} height={413} unoptimized />
    </Link>
  );
}
