import Link from 'next/link';

export default function NotFound(){
  return <section className="page-hero"><h1>Không tìm thấy trang này</h1><p>Mời bạn quay lại trang chủ để tiếp tục khám phá Miên Hương.</p><Link className="btn" href="/">Về trang chủ</Link></section>;
}
