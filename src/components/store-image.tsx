'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

export function StoreImage({ src, alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState<ImageProps['src']>();
  if (failed === src) {
    return <span className="store-image-fallback" role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={!alt}>
      <small aria-hidden="true">Miên Hương</small>
      <span aria-hidden="true">Ảnh đang được cập nhật</span>
    </span>;
  }
  return <Image {...props} src={src} alt={alt} onError={() => setFailed(src)} />;
}
