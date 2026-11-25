import type { Metadata } from 'next';
import { Wishlist } from '@/components/wishlist';

export const metadata: Metadata = { title: 'Mùi hương đã lưu', robots: { index: false } };

export default function WishlistPage() {
  return (
    <>
      <section className="page-hero"><h1>Mùi hương đã lưu</h1><p>Danh sách được lưu trên trình duyệt này để bạn có thể quay lại khi muốn.</p></section>
      <section className="container section"><Wishlist /></section>
    </>
  );
}
