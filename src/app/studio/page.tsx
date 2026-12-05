import Image from 'next/image';
import type { Metadata } from 'next';
import { CandleCustomizer } from '@/components/candle-customizer';
import { toStudioScent } from '@/lib/studio';

export const metadata: Metadata = { title: 'Dệt Hương', description: 'Tạo một cây nến 180 g từ mùi, màu sáp, men gốm và lời nhắn của bạn.' };

export default async function StudioPage({searchParams}:{searchParams:Promise<{scent?:string;edit?:string}>}) {
  const query = await searchParams;
  const scent = typeof query.scent==='string' ? toStudioScent(query.scent) ?? '' : '';
  return <><section className="page-hero feedback-hero"><h1><Image src="/mien-huong/det-huong.webp" alt="Dệt Hương" width={520} height={145} priority/></h1><p>Tự tay dệt nên miền hương mang dấu ấn riêng của bạn.</p><a className="btn" href="#bat-dau">Bắt đầu</a></section><section className="container section"><CandleCustomizer scent={scent} editId={typeof query.edit==='string'?query.edit:undefined}/></section></>;
}
