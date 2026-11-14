import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getPool } from '@/lib/mysql';
import { isAdminEmail,signSession,setSessionCookie } from '@/lib/auth';

export async function POST(request:Request){
  try{
    const body=await request.json();const name=String(body.name||'').trim();const email=String(body.email||'').trim().toLowerCase();const password=String(body.password||'');
    if(name.length<2||name.length>120)return NextResponse.json({error:'Tên cần có từ 2 đến 120 ký tự.'},{status:400});
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return NextResponse.json({error:'Email chưa đúng định dạng.'},{status:400});
    if(password.length<8)return NextResponse.json({error:'Mật khẩu cần có ít nhất 8 ký tự.'},{status:400});
    const pool=getPool();const [existing]=await pool.execute('SELECT id FROM users WHERE email=? LIMIT 1',[email]);
    if((existing as {id:number}[]).length)return NextResponse.json({error:'Email này đã có tài khoản.'},{status:409});
    const hash=await bcrypt.hash(password,12);const admin=isAdminEmail(email)?1:0;
    const [insert]=await pool.execute('INSERT INTO users (full_name,email,password_hash,is_admin) VALUES (?,?,?,?)',[name,email,hash,admin]);
    const user={id:Number((insert as {insertId:number}).insertId),email,name,isAdmin:admin===1};const token=await signSession(user);const response=NextResponse.json({user});setSessionCookie(response,token);return response;
  }catch(error){console.error('Register API error:',error);return NextResponse.json({error:'Chưa thể tạo tài khoản. Hãy kiểm tra MySQL và cấu hình trong .env.local.'},{status:500})}
}
