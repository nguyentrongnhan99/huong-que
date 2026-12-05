import type { Metadata } from 'next';
import Link from 'next/link';
import { StoreImage as Image } from '@/components/store-image';
import { imageUrl } from '@/lib/data';

export const metadata: Metadata = {title: 'Vietnamese memories, woven in scent', description:'Discover Miên Hương candles inspired by the everyday scents of Vietnam.'};

const sections = [
  ['about','About Miên Hương','Familiar scents from Vietnamese memories, lit with a personal touch.','About the brand','/about'],
  ['original','Single scents','Try roasted coffee, pomelo blossoms, old wood, and other familiar scents as individual candles.','Browse single scents','/collections?view=original'],
  ['discovery','Chạm Hương · Discovery set','Choose three scents to try as 20 g white wax candles. The set costs ₫89,000.','Choose your samples','/cham-huong'],
  ['collections','Gửi Hương · Collections','Explore blended scents inspired by Vietnamese homes, seasons, city streets, and Tết.','Explore the collections','/collections'],
  ['studio','Dệt Hương · Design a candle','Start with a memory or a preference. Choose one to three wax layers, then personalize the ceramic jar and add an optional voice message.','Open the candle studio','/studio'],
  ['stories','Stories behind the scents','Read about the familiar smells of a grandmother’s kitchen, the first pot of tea, and flowers drifting down a city lane.','Read our stories','/stories'],
  ['artisans','Artisans','Discover the Bát Tràng pottery tradition behind our glazes and motifs.','Explore the craft','/artisans'],
  ['support','Support','Find candle care instructions, contact details, and order lookup.','Get support','/support'],
] as const;

export default function EnglishHome() {
  return <div lang="en">
    <section className="feedback-home-hero">
      <Image src={imageUrl('photo-1603006905003-be475563bc59',1600)} alt="" fill unoptimized preload sizes="100vw"/>
      <div className="mh-shell"><h1>Vietnamese memories,<br/><em>woven in scent.</em></h1><p>Discover a familiar fragrance or make a candle that holds a memory of your own.</p><Link className="mh-button mh-button-light" href="#discovery">Explore our candles</Link></div>
    </section>
    <div className="container section feedback-english">
      <p>Product details and checkout are available in Vietnamese.</p>
      {sections.map(([id,title,copy,label,href])=><section id={id} key={id}><h2>{title}</h2><p>{copy}</p><Link className="text-link" href={href} hrefLang="vi">{label}</Link></section>)}
    </div>
  </div>;
}
