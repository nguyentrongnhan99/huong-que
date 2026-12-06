'use client';

import { useState } from 'react';

export function InquiryForms() {
  const [done, setDone] = useState(false);
  return <form className="form-stack commerce-panel" onSubmit={event=>{event.preventDefault();setDone(true)}}>
    <h2>Yêu cầu báo giá B2B</h2><p>Phiên bản minh họa cho quà tặng doanh nghiệp.</p>
    <label>Tên công ty<input name="company" required maxLength={120}/></label><label>Số lượng dự kiến<input type="number" name="quantity" min={1} required/></label>
    <label>Ngân sách dự kiến (₫)<input type="number" name="budget" min={0} required/></label><label>Hạn cần quà<input name="deadline" type="date" required/></label>
    <label>Nhu cầu thương hiệu hoặc cá nhân hóa<textarea name="branding" maxLength={800} required/></label>
    <button className="btn">Xem thử yêu cầu báo giá</button>{done&&<p role="status">Đã kiểm tra yêu cầu mô phỏng. Nội dung chưa được gửi.</p>}
  </form>;
}
