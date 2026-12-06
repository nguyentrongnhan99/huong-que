export const packagingOptions = [
  { id: 'standard', name: 'Hộp giấy tiêu chuẩn', price: 0, description: 'Hộp gập với họa tiết theo bộ sưu tập và khung tên Miên Hương.' },
  { id: 'gift', name: 'Hộp quà tặng', price: 59000, description: 'Hộp cứng màu trắng, trang trí họa tiết gốm Bát Tràng và thắt nơ' },
  { id: 'house', name: 'Hộp mái nhà', price: 59000, description: 'Dáng nhà Việt truyền thống, gợi một nơi để trở về.' },
  { id: 'shutters', name: 'Hộp cửa chớp', price: 59000, description: 'Hai cánh mở như khung cửa trên một con phố cũ.' },
  { id: 'popup', name: 'Hộp tranh nổi', price: 69000, description: 'Các lớp tranh mở ra thành một khung cảnh nhiều chiều.' },
  { id: 'octagon', name: 'Hộp bát giác', price: 69000, description: 'Dáng tám cạnh lấy cảm hứng từ hộp quà truyền thống.' },
] as const;

export function getPackaging(id: string) {
  return packagingOptions.find(option => option.id === id);
}

export function signaturePackagingId(id: string) {
  return id !== 'standard' && getPackaging(id) ? 'gift' : 'standard';
}
