import { NextResponse } from 'next/server';
import { readSession } from '@/lib/auth';
import { getPool } from '@/lib/mysql';

type ItemInput={id?:unknown;name?:unknown;price?:unknown;image?:unknown;detail?:unknown;quantity?:unknown};
export async function POST(request:Request){
  try{
    const body=await request.json();const name=String(body.name||'').trim();const email=String(body.email||'').trim().toLowerCase();const phone=String(body.phone||'').trim();const address=String(body.address||'').trim();const deliveryDate=String(body.deliveryDate||'');const note=String(body.note||'').trim().slice(0,300);const giftWrap=Boolean(body.giftWrap);
    if(name.length<2||!/^\S+@\S+\.\S+$/.test(email)||phone.length<8||address.length<8)return NextResponse.json({error:'Vui lòng kiểm tra lại thông tin nhận hàng.'},{status:400});
    if(!/^\d{4}-\d{2}-\d{2}$/.test(deliveryDate)||Number.isNaN(Date.parse(`${deliveryDate}T00:00:00`)))return NextResponse.json({error:'Ngày giao hàng không hợp lệ.'},{status:400});
    const input=Array.isArray(body.items)?body.items as ItemInput[]:[];if(!input.length||input.length>50)return NextResponse.json({error:'Giỏ hàng trống hoặc có quá nhiều dòng sản phẩm.'},{status:400});
    const items=input.map((item)=>{const price=Number(item.price);const quantity=Number(item.quantity);if(!Number.isSafeInteger(price)||price<0||!Number.isSafeInteger(quantity)||quantity<1||quantity>99)throw new Error('INVALID_CART');return {id:String(item.id||'').slice(0,120),name:String(item.name||'Sản phẩm').slice(0,160),price,image:String(item.image||'').slice(0,1000),detail:String(item.detail||'').slice(0,1000),quantity}});
    const total=items.reduce((sum,item)=>sum+item.price*item.quantity,0)+(giftWrap?35000:0);if(!Number.isSafeInteger(total)||total<0)return NextResponse.json({error:'Tổng đơn hàng không hợp lệ.'},{status:400});
    const session=await readSession();const orderCode=`HQ-${Date.now()}-${Math.floor(Math.random()*900+100)}`;
    const [result]=await getPool().execute('INSERT INTO orders (order_code,user_id,customer_name,customer_email,customer_phone,shipping_address,delivery_date,gift_wrap,note,items,total_amount,status,payment_method) VALUES (?,?,?,?,?,?,?,?,?,?,?,? ,?)',[orderCode,session?.id||null,name,email,phone,address,deliveryDate,giftWrap?1:0,note,JSON.stringify(items),total,'paid','QR demo']);
    return NextResponse.json({ok:true,orderCode,id:Number((result as {insertId:number}).insertId),totalAmount:total});
  }catch(error){if(error instanceof Error&&error.message==='INVALID_CART')return NextResponse.json({error:'Sản phẩm trong giỏ hàng có thông tin không hợp lệ.'},{status:400});console.error('Order API error:',error);return NextResponse.json({error:'Chưa lưu được đơn hàng. Hãy kiểm tra MySQL và database đã tạo.'},{status:500})}
}
