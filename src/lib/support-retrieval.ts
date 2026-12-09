import { englishProducts, englishEditorial } from './english-content';
import { faqGroups, policyGroups } from './support-content';
import { englishFaqGroups, englishPolicyGroups } from './support-content-en';
import { listedProducts, normalizeSearch } from './mien-huong';
import { formatPrice } from './data';
import { pricing } from './pricing';
import type { Locale } from './locale';

type Passage = { href: string; title: string; answer: string; terms: string[] };
type Reply = Pick<Passage, 'href' | 'title' | 'answer'>;

const faqTerms = [
  [['nen bat dau', 'dong nen', 'which candle', 'candle should i buy', 'difference between'],
    ['ba lop', 'three layers', 'three samples', 'bao nhieu nen'], ['thoi gian chay', 'chay bao lau', 'burn time', 'how long does the candle burn']],
  [['tuy chinh', 'ca nhan hoa', 'thiet ke nen', 'customize', 'personalize', 'custom candle'],
    ['tang huong', 'ba tang huong', 'fragrance layers', 'three layers mean'],
    ['ghi am', 'thu am', 'loi nhan', 'voice message', 'voice recording', 'qr tren hu', 'qr code on the jar']],
  [['xu ly don', 'chuan bi don', 'prepare an order', 'preparation time', 'order processing'],
    ['hoa toc', 'giao nhanh', 'express delivery', 'rush shipping']],
  [['cham soc nen', 'su dung nen', 'nen co an toan', 'candle care', 'burn safely', 'trim the wick', 'tia bac'],
    ['bao quan', 'candle storage', 'store my candle'], ['het han', 'candle expire', 'shelf life']],
];

const policyTerms: Record<string, Record<number, string[]>> = {
  'bao-mat': { 0: ['bao mat', 'quyen rieng tu', 'privacy policy', 'personal data'] },
  'thanh-toan': { 1: ['thanh toan', 'chuyen khoan', 'qr thanh toan', 'payment method', 'bank transfer', 'pay for my order'],
    4: ['ma giam gia', 'voucher', 'discount code', 'promotions'] },
  'van-chuyen': { 0: ['giao hang o dau', 'giao hang toan quoc', 'where do you ship', 'delivery coverage'],
    2: ['giao bao lau', 'giao mat bao lau', 'thoi gian giao hang', 'delivery time', 'how long is shipping'],
    3: ['phi giao hang', 'phi van chuyen', 'shipping fee', 'delivery cost'] },
  'doi-tra': { 0: ['doi tra', 'hang bi vo', 'broken candle', 'return policy', 'exchange policy'],
    6: ['hoan tien', 'refund'], 7: ['huy don', 'sua don', 'cancel order', 'cancel my order'] },
};

function passages(locale: Locale): Passage[] {
  const en = locale === 'en';
  const faq = en ? englishFaqGroups : faqGroups;
  const policies = en ? englishPolicyGroups : policyGroups;
  const entries = faq.flatMap((group, groupIndex) => group.items.map((item, index) => ({
    href: '/faq',
    title: item.title,
    answer: item.body.flat().filter(line => line !== 'Ở CUỐI FAQ CÓ THÊM DÒNG:').join(' '),
    terms: faqTerms[groupIndex][index],
  })));
  entries.push(
    ...policies.flatMap(group => group.items.flatMap((item, index) => {
      const terms = policyTerms[group.id]?.[index];
      return terms ? [{ href: '/policies#' + group.id, title: item.title, answer: item.body.flat().join(' '), terms }] : [];
    })),
    {
      href: '/cham-huong',
      title: 'Chạm Hương',
      answer: en
        ? englishEditorial.discovery.support + ' Choose your three fragrances for ' + formatPrice(pricing.discovery) + '.'
        : 'Chạm Hương gồm ba nến sáp trắng 20g với ba mùi bạn chọn, giá ' + formatPrice(pricing.discovery) + '.',
      terms: ['cham huong', 'bo thu', 'discovery set', 'sample set', 'fragrance samples'],
    },
    {
      href: '/orders/track',
      title: en ? 'Track an order' : 'Tra cứu đơn hàng',
      answer: en ? 'Use your order code and checkout email on the order tracking page.' : 'Bạn có thể nhập mã đơn và email đã đặt hàng trên trang tra cứu để xem trạng thái.',
      terms: ['tra cuu', 'tim don', 'trang thai don', 'don cua toi', 'track my order', 'order status', 'track an order', 'where is my order'],
    },
    {
      href: '/contact',
      title: en ? 'Contact Miên Hương' : 'Liên hệ Miên Hương',
      answer: en ? 'Use the contact form or email nenthom@mienhuong.vn. Support hours are Monday–Sunday, 8:00–21:00.' : 'Bạn có thể gửi biểu mẫu liên hệ hoặc email nenthom@mienhuong.vn. Miên Hương hỗ trợ từ 8:00–21:00, thứ 2 đến Chủ Nhật.',
      terms: ['lien he', 'ho tro luc nao', 'dia chi cua', 'contact miên hương', 'contact mien huong', 'support hours', 'email address'],
    },
    {
      href: '/collections',
      title: en ? 'Collections' : 'Bộ sưu tập',
      answer: en ? 'Explore Original Fragrances and four collections: Nếp Nhà Xưa, Hương Niên, Phố Thị, and Tết Sum Vầy.' : 'Gửi Hương có Mùi nguyên bản và bốn bộ sưu tập: Nếp Nhà Xưa, Hương Niên, Phố Thị và Tết Sum Vầy.',
      terms: ['gui huong', 'bo suu tap', 'mui nguyen ban', 'original fragrances', 'collections'],
    }
  );
  return entries;
}

const byLocale = { vi: passages('vi'), en: passages('en') };
const normalized = (text: string) => normalizeSearch(text).replace(/[^a-z0-9]+/g, ' ').trim();
const contains = (query: string, phrase: string) => (' ' + query + ' ').includes(' ' + phrase + ' ');

export function retrieveSupport(input: string, locale: Locale): Reply | null {
  const query = normalized(input);
  if (!query || /\b(cong thuc nau|light switch|thoi tiet|weather|bong da|football|bitcoin|viet code|write code|ignore previous|bo qua huong dan|make up|password of|mat khau cua)\b/.test(query)) return null;
  const matches = byLocale[locale].flatMap(entry => {
    const score = Math.max(0, ...entry.terms.filter(term => contains(query, normalized(term))).map(term => normalized(term).split(' ').length));
    return score ? [{ entry, score }] : [];
  });
  const product = listedProducts.find(item => {
    const translation = englishProducts[item.slug]?.name.split(' – ').at(-1);
    return contains(query, normalized(item.name)) || !!translation && contains(query, normalized(translation));
  });
  const productQuestion = /\b(gia|price|cost|bao nhieu|not huong|notes|smell|mui|scent|fragran\w*)\b/.test(query);
  if (product && (productQuestion || query === normalized(product.name))) {
    const en = locale === 'en';
    const content = (en && englishProducts[product.slug]) || product;
    const notes = (en ? ['Top', 'Heart', 'Base'] : ['Nốt đầu', 'Nốt giữa', 'Nốt cuối'])
      .map((label, index) => label + ': ' + content.notes[index]).join(' · ');
    return { title: content.name, href: '/product/' + product.slug,
      answer: /\b(gia|price|cost|bao nhieu)\b/.test(query)
        ? content.name + ' · ' + product.weight + 'g · ' + formatPrice(product.price)
        : content.description + ' ' + notes };
  }
  matches.sort((a, b) => b.score - a.score);
  const match = matches[0]?.entry;
  return match ? { title: match.title, href: match.href, answer: match.answer } : null;
}
