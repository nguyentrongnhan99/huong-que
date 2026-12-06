export const discoveryVoucher = { code: 'CHAMHUONG20', amount: 20_000 } as const;

export const qrPaymentMethod = 'Chuyển khoản QR';

export type CheckoutQuote = {
  subtotal: number;
  shipping: { name: string; fee: number };
  discount: number;
  totalAmount: number;
};

export type OrderReceiptData = CheckoutQuote & {
  orderCode: string;
  deliveryDate: string;
  paymentMethod: string;
  voucherCode?: string;
  lines: { name: string; quantity: number; price: number; detail: string; kitId?: string | null }[];
};
