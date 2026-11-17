import {getPool} from '@/lib/mysql';
export const runtime='nodejs';
export async function GET(request:Request,{params}:{params:Promise<{id:string}>}){
 const {id}=await params;if(!/^[a-f0-9]{48}$/.test(id))return new Response(null,{status:404});
 try{
  const [rows]=await getPool().execute('SELECT mime,audio FROM voice_messages WHERE id=?',[id]);
  const row=(rows as {mime:string;audio:Buffer}[])[0];if(!row)return new Response(null,{status:404});
  const bytes=new Uint8Array(row.audio);const total=bytes.byteLength;
  const headers=new Headers({'Content-Type':row.mime,'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Accept-Ranges':'bytes'});
  const range=request.headers.get('range');
  if(range){
   const match=/^bytes=(\d*)-(\d*)$/.exec(range);if(!match||(!match[1]&&!match[2]))return new Response(null,{status:416,headers:{'Content-Range':`bytes */${total}`}});
   let start:number,end:number;
   if(!match[1]){const suffix=Number(match[2]);start=Math.max(0,total-suffix);end=total-1;}else{start=Number(match[1]);end=match[2]?Math.min(Number(match[2]),total-1):total-1;}
   if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>=total||end<start)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${total}`}});
   headers.set('Content-Range',`bytes ${start}-${end}/${total}`);headers.set('Content-Length',String(end-start+1));
   return new Response(bytes.slice(start,end+1),{status:206,headers});
  }
  headers.set('Content-Length',String(total));return new Response(bytes,{headers});
 }catch(error){console.error('Voice playback:',error);return new Response(null,{status:500})}
}
