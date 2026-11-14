import { NextResponse } from 'next/server';
import { getPool } from '@/lib/mysql';

export async function POST(request:Request){try{const body=await request.json();const email=String(body.email||'').trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return NextResponse.json({error:'Email chưa đúng định dạng.'},{status:400});const [result]=await getPool().execute('INSERT IGNORE INTO subscriptions (email) VALUES (?)',[email]);if((result as {affectedRows:number}).affectedRows===0)return NextResponse.json({error:'Email này đã đăng ký nhận thư rồi.'},{status:409});return NextResponse.json({ok:true})}catch(error){console.error('Subscribe API error:',error);return NextResponse.json({error:'Chưa lưu được email. Hãy kiểm tra MySQL và database đã tạo.'},{status:500})}}
