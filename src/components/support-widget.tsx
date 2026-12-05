'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MessageCircle, X } from 'lucide-react';
import { normalizeScentText } from '@/lib/scent-profile';

const answers = [
  { label: 'Mua bộ thử', terms: /thu|89|cham|sample/, answer: 'Chạm Hương gồm ba nến sáp trắng 20 g với ba mùi bạn chọn, giá 89.000 ₫.', href: '/cham-huong' },
  { label: 'Tự thiết kế nến', terms: /det|thiet ke|ghi am|qr|sap|tang|lop/, answer: 'Dệt Hương cho phép chọn 1–3 lớp sáp, màu men, dáng hũ, họa tiết và ghi âm lời nhắn qua QR.', href: '/studio' },
  { label: 'Tìm đơn hàng', terms: /don|giao|ship|thanh toan/, answer: 'Bạn có thể nhập mã đơn và email đã đặt hàng để xem trạng thái.', href: '/orders/track' },
  { label: 'Chăm sóc nến', terms: /cham soc|dot|thap|bac|bao quan/, answer: 'Tỉa bấc còn khoảng 0,6 cm trước khi thắp. Đặt nến trên bề mặt chịu nhiệt và quan sát trong suốt thời gian đốt.', href: '/faq' },
];

export function SupportWidget() {
  const [open,setOpen] = useState(false);
  const [chat,setChat] = useState(false);
  const [question,setQuestion] = useState('');
  const [reply,setReply] = useState<(typeof answers)[number] | null>();
  return <aside className="feedback-support" aria-label="Liên hệ hỗ trợ" onKeyDown={event=>{if(event.key==='Escape')setOpen(false)}}>
    {open && <div className="feedback-support-panel" id="feedback-support-panel">
      <h2>Liên hệ hỗ trợ</h2>
      <div className="feedback-picker"><Link className="option" href="/contact" onClick={()=>setOpen(false)}>Contact</Link><button type="button" className="option" aria-expanded={chat} onClick={()=>setChat(!chat)}>Chatbot</button></div>
      {chat && <>
        <p>Hỏi về bộ thử, thiết kế nến, chăm sóc nến hoặc tra cứu đơn.</p>
        <div className="feedback-picker">{answers.map(item=><button type="button" className="option" key={item.href} onClick={()=>setReply(item)}>{item.label}</button>)}</div>
        <form onSubmit={event=>{event.preventDefault();setReply(answers.find(item=>item.terms.test(normalizeScentText(question))) ?? null);setQuestion('')}}>
          <label>Câu hỏi<input value={question} onChange={event=>setQuestion(event.target.value)} maxLength={200} required/></label><button className="btn" type="submit">Gửi</button>
        </form>
        {reply !== undefined && <div aria-live="polite"><p>{reply?.answer ?? 'Mình chưa có câu trả lời cho câu hỏi này. Bạn có thể xem FAQ hoặc liên hệ Miên Hương.'}</p><Link className="text-link" href={reply?.href ?? '/support'} onClick={()=>setOpen(false)}>{reply?.label ?? 'Trang hỗ trợ'}</Link></div>}
      </>}
    </div>}
    <button type="button" className="btn feedback-support-open" aria-label={open?'Đóng hỗ trợ':'Liên hệ hỗ trợ'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X size={20}/>:<MessageCircle size={20}/>}<span>{open?'Đóng':'Hỗ trợ'}</span></button>
  </aside>;
}
