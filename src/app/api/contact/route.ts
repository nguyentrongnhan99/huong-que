import { ensureContactMessages } from '@/lib/demo-storage';
import { getPool } from '@/lib/mysql';

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  const question = typeof body?.question === 'string' ? body.question.trim() : '';
  const requestId = typeof body?.requestId === 'string' ? body.requestId : '';
  if (name.length < 2 || name.length > 100 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !question || question.length > 800 || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(requestId)) {
    return Response.json({ error: 'Bạn kiểm tra lại tên, email và câu hỏi nhé.' }, { status: 400 });
  }
  try {
    await ensureContactMessages();
    await getPool().execute(
      'INSERT INTO contact_messages (request_id,name,email,question) VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE request_id=request_id',
      [requestId, name, email, question],
    );
    return Response.json({ received: true }, { status: 201 });
  } catch (error) {
    console.error('Contact message could not be saved', error instanceof Error ? error.name : 'Unknown error');
    return Response.json({ error: 'Chưa gửi được câu hỏi. Nội dung vẫn còn trong biểu mẫu, bạn có thể thử lại.' }, { status: 500 });
  }
}
