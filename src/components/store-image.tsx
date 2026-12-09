'use client';

import { useText } from '@/components/locale-provider';
import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

export function StoreImage({ src, alt, ...props }: ImageProps) {
  const t = useText();
  const [failed, setFailed] = useState<ImageProps['src']>();
  if (failed === src) {
    return <span className="store-image-fallback" role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={!alt}>
      <small aria-hidden="true">Miên Hương</small>
      <span aria-hidden="true">{t("Ảnh đang được cập nhật")}</span>
    </span>;
  }
  return <Image {...props} src={src} alt={alt} onError={() => setFailed(src)} />;
}
