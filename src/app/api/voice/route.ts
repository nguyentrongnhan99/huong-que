import {createHash,randomBytes} from 'node:crypto';
import {getPool} from '@/lib/mysql';
export const runtime='nodejs';
export async function POST(request:Request){
  try {
    const length=Number(request.headers.get('content-length')||0);
    if(length>1600000)return Response.json({error:'Bản ghi vượt quá dung lượng cho phép.'},{status:413});
    const form=await request.formData();const file=form.get('audio');
    if(!(file instanceof File)||file.size===0||file.size>1500000||!/^audio\/(webm|ogg|mp4|mpeg|wav)(;|$)/.test(file.type))return Response.json({error:'Bản ghi không hợp lệ hoặc vượt 1,5 MB.'},{status:400});
    const pool=getPool();
    const ip=request.headers.get('x-real-ip')||request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'unknown';
    const secret=process.env.AUTH_SECRET;
    if(!secret||secret.length<32)throw new Error('AUTH_SECRET missing');
    const key=createHash('sha256').update(secret).update(ip).digest('hex');
    const bucket=new Date().toISOString().slice(0,13);
    await pool.execute('INSERT INTO voice_rate_limits (client_hash,hour_bucket,attempts) VALUES (?,?,1) ON DUPLICATE KEY UPDATE attempts=attempts+1',[key,bucket]);
    const [rows]=await pool.execute('SELECT attempts FROM voice_rate_limits WHERE client_hash=? AND hour_bucket=?',[key,bucket]);
    if(Number((rows as {attempts:number}[])[0]?.attempts)>10)return Response.json({error:'Bạn đã ghi âm nhiều lần. Vui lòng thử lại sau.'},{status:429});
    const id=randomBytes(24).toString('hex');
    await pool.execute('INSERT INTO voice_messages (id,mime,audio) VALUES (?,?,?)',[id,file.type,Buffer.from(await file.arrayBuffer())]);
    return Response.json({id});
  } catch(e){console.error('Voice upload:',e);return Response.json({error:'Không lưu được bản ghi, vui lòng thử lại.'},{status:500});}
}
