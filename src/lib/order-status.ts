export const orderStatus: Record<string, string> = {
  paid: 'Đã xác nhận',
  processing: 'Đang chuẩn bị',
  shipped: 'Đang giao',
  completed: 'Đã giao',
  cancelled: 'Đã hủy',
};

export type OrderSummary = {
  order_code: string;
  total_amount: number;
  delivery_date: string;
  status: string;
  payment_method?: string;
};
