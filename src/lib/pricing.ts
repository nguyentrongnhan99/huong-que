export const pricing = {
  version: 'mien-huong-v2',
  discovery: 105_000,
  signature: 215_000,
  studio: 309_000,
} as const;

export const shippingOptions = [
  { id: 'standard', name: 'Giao tiêu chuẩn', fee: 25_000 },
  { id: 'scheduled', name: 'Hẹn ngày nhận', fee: 35_000 },
] as const;

export function getShipping(id: string) {
  return shippingOptions.find(option => option.id === id);
}

const deliveryDateFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });

export function formatDeliveryDate(date: Date) {
  return deliveryDateFormat.format(date);
}

export function localDeliveryDate(daysAhead = 0) {
  return formatDeliveryDate(new Date(Date.now() + daysAhead * 86_400_000));
}
