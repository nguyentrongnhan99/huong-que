import type { Metadata } from 'next';
import { getPool } from '@/lib/mysql';
import { getProduct } from '@/lib/mien-huong';
import { TrialFollowup } from '@/components/trial-followup';

export const metadata: Metadata = {title:'Sau khi thử mùi',robots:{index:false,follow:false},referrer:'no-referrer'};

async function kitScents(kitId:string):Promise<string[]>{
  const match=/^(MH-[A-F0-9]{28})\.(\d{1,2})$/.exec(kitId);
  if(!match)return [];
  try{
    const [result]=await getPool().execute('SELECT items FROM orders WHERE order_code=? LIMIT 1',[match[1]]);
    const value=(result as {items:unknown}[])[0]?.items;
    const items=typeof value==='string'?JSON.parse(value):value;
    const item=Array.isArray(items)?items[Number(match[2])]:null;
    if(item?.selection?.kind!=='discovery'||!Array.isArray(item.selection.scents))return [];
    return item.selection.scents.filter((slug:unknown)=>typeof slug==='string'&&getProduct(slug));
  }catch{return [];}
}

export default async function Discover({params}:{params:Promise<{kitId:string}>}){
  const {kitId}=await params;
  const scents=await kitScents(kitId);
  return <><section className="page-hero"><h1>Bạn đã tìm thấy mùi hương của mình?</h1><p>{scents.length===3?'Xem lại ba mùi trong bộ thử và chọn mùi bạn muốn giữ lại.':'Bạn có thể chọn mùi mình đã thử từ danh mục.'}</p></section>
  <div className="container section commerce-narrow"><TrialFollowup slugs={scents}/></div></>;
}
