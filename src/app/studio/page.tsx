import { serverText } from '@/lib/server-locale';
import type { Metadata } from 'next';
import { CandleCustomizer } from '@/components/candle-customizer';
import { toStudioScent } from '@/lib/studio';

export async function generateMetadata(): Promise<Metadata> {
  const t = await serverText();
  return { title: t('Dệt Hương'), description: t('Tạo một cây nến 180g từ mùi, màu sáp, men gốm và lời nhắn của bạn.') };
}

export default async function StudioPage({searchParams}:{searchParams:Promise<{scent?:string;edit?:string}>}) {
  const query = await searchParams;
  const scent = typeof query.scent==='string' ? toStudioScent(query.scent) ?? '' : '';
  return <CandleCustomizer scent={scent} editId={typeof query.edit==='string'?query.edit:undefined}/>;
}
