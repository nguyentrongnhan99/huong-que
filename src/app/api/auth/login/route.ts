import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getPool } from '@/lib/mysql';
import { isAdminEmail,signSession,setSessionCookie } from '@/lib/auth';

type UserRow={id:number;email:string;full_name:string;password_hash:string;is_admin:number|boolean};
export async function POST(request:Request){
  try{
    const body=await request.json();const email=String(body.email||'').trim().toLowerCase();const password=String(body.password||'');
    const [rows]=await getPool().execute('SELECT id,email,full_name,password_hash,is_admin FROM users WHERE email=? LIMIT 1',[email]);const user=(rows as UserRow[])[0];
    if(!user||!(await bcrypt.compare(password,user.password_hash)))return NextResponse.json({error:'Email hoặc mật khẩu chưa chính xác.'},{status:401});
    await getPool().execute('UPDATE users SET last_login_at=CURRENT_TIMESTAMP WHERE id=?',[user.id]);
    const session={id:user.id,email:user.email,name:user.full_name,isAdmin:Boolean(user.is_admin)||isAdminEmail(user.email)};const token=await signSession(session);const response=NextResponse.json({user:session});setSessionCookie(response,token);return response;
  }catch(error){console.error('Login API error:',error);return NextResponse.json({error:'Chưa thể đăng nhập. Hãy kiểm tra MySQL và cấu hình trong .env.local.'},{status:500})}
}
