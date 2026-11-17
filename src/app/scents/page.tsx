import type { Metadata } from 'next';
import { imageUrl } from '@/lib/data';
import { getScentStories } from '@/lib/catalog';
export const metadata:Metadata={title:'Ký ức mùi hương'};
export default async function Scents(){const scents=await getScentStories();return <><section className="page-hero"><span className="eyebrow-light">TỦ HƯƠNG CỦA NGƯỜI VIỆT</span><h1>Mỗi mùi hương, một miền nhớ</h1><p>Một con phố mùa thu, mái tóc của bà, chiều cuối năm bên gia đình. Mỗi mùi hương mở ra một câu chuyện rất riêng để bạn chậm lại và nhớ về.</p></section><section className="container page-content"><div className="story-grid">{scents.map(s=><article className="story-card" key={s.name}><div className="story-card-photo" style={{backgroundImage:`url('${imageUrl(s.image,800)}')`}}/><h2>{s.name}</h2><h3>{s.title}</h3><p>{s.story}</p></article>)}</div></section></>}
