import type { Metadata } from 'next';
import { CandleCustomizer } from '@/components/candle-customizer';
import { toStudioScent } from '@/lib/studio';

export const metadata: Metadata = { title: 'Dệt Hương', description: 'Tạo một cây nến 180 g từ mùi, màu sáp, men gốm và lời nhắn của bạn.' };

export default async function StudioPage({searchParams}:{searchParams:Promise<{scent?:string;edit?:string}>}) {
  const query = await searchParams;
  const scent = typeof query.scent==='string' ? toStudioScent(query.scent) ?? '' : '';
  return <><section className="page-hero"><h1>Dệt Hương</h1><p>Tạo một cây nến 180 g từ mùi, màu sáp, men gốm và lời nhắn của bạn.</p></section><section className="container section"><CandleCustomizer scent={scent} editId={typeof query.edit==='string'?query.edit:undefined}/></section></>;
}
