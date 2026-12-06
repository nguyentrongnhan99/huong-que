export const discoveryVoucher = { code: 'CHAMHUONG20', amount: 20_000 } as const;

export const demoPaymentMethods = [
  { id: 'qr', name: 'Mã QR thử nghiệm', description: 'Mở màn hình thanh toán QR với mã dành riêng cho bản demo.' },
  { id: 'transfer', name: 'Chuyển khoản mô phỏng', description: 'Xem số tiền và nội dung giao dịch mẫu trước khi kiểm tra kết quả.' },
  { id: 'wallet', name: 'Ví điện tử mô phỏng', description: 'Xác nhận đơn trên màn hình thử nghiệm ví điện tử.' },
] as const;

export function getDemoPaymentMethod(id: string) {
  return demoPaymentMethods.find(method => method.id === id);
}

export type CheckoutQuote = {
  subtotal: number;
  shipping: { name: string; fee: number };
  discount: number;
  totalAmount: number;
};

export type DemoReceipt = CheckoutQuote & {
  orderCode: string;
  deliveryDate: string;
  paymentMethod: string;
  voucherCode?: string;
  lines: { name: string; quantity: number; price: number; detail: string; kitId?: string | null }[];
};
