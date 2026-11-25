import { createHash, randomBytes } from 'node:crypto';
import { getPool } from '@/lib/mysql';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  if (Number(request.headers.get('content-length')) > 16000) {
    return Response.json({ error: 'Thông điệp quá dài.' }, { status: 413 });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: 'Thông điệp không hợp lệ.' }, { status: 400 });
  }
  if (!payload || typeof payload !== 'object') return Response.json({ error: 'Thông điệp không hợp lệ.' }, { status: 400 });

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';
  const story = payload.shareStory === true && typeof payload.story === 'string' ? payload.story.trim() : '';
  const voiceId = typeof payload.voiceId === 'string' ? payload.voiceId : '';
  if (!name || name.length > 100 || message.length > 500 || story.length > 1500 ||
    (!message && !story && !voiceId) || (voiceId && !/^[a-f0-9]{48}$/.test(voiceId))) {
    return Response.json({ error: 'Hãy kiểm tra tên nến và nội dung muốn chia sẻ.' }, { status: 400 });
  }

  try {
    const pool = getPool();
    const secret = process.env.AUTH_SECRET;
    if (!secret || secret.length < 32) throw new Error('Missing session secret');
    const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
    const clientHash = createHash('sha256').update(secret).update('memory:').update(ip).digest('hex');
    const hour = new Date().toISOString().slice(0, 13);
    await pool.execute('INSERT INTO voice_rate_limits (client_hash,hour_bucket,attempts) VALUES (?,?,1) ON DUPLICATE KEY UPDATE attempts=attempts+1', [clientHash, hour]);
    const [limits] = await pool.execute('SELECT attempts FROM voice_rate_limits WHERE client_hash=? AND hour_bucket=?', [clientHash, hour]);
    if ((limits as { attempts: number }[])[0]?.attempts > 20) {
      return Response.json({ error: 'Bạn đã tạo nhiều mã QR. Vui lòng thử lại sau.' }, { status: 429 });
    }
    if (voiceId) {
      const [voices] = await pool.execute('SELECT id FROM voice_messages WHERE id=?', [voiceId]);
      if (!(voices as unknown[]).length) return Response.json({ error: 'Không tìm thấy bản ghi âm.' }, { status: 400 });
    }
    const id = randomBytes(24).toString('hex');
    await pool.execute('INSERT INTO memory_messages (id,candle_name,message,shared_story,voice_id) VALUES (?,?,?,?,?)', [id, name, message, story, voiceId || null]);
    return Response.json({ id, path: '/memory/' + id }, { status: 201 });
  } catch (error) {
    console.error('Memory message creation failed', error);
    return Response.json({ error: 'Chưa tạo được mã QR. Mời bạn thử lại.' }, { status: 500 });
  }
}
