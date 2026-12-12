import { englishProducts } from './english-content';
import { faqGroups, policyGroups } from './support-content';
import { englishFaqGroups, englishPolicyGroups } from './support-content-en';
import { getCollection, listedProducts } from './mien-huong';
import { supportFacts, supportMoney } from './support-facts';
import type { Locale } from './locale';

export type SupportSource = { href: string; title: string };
type KnowledgeEntry = SupportSource & { text: string; semanticLabel?: string };

const semanticLabels: Partial<Record<keyof ReturnType<typeof supportFacts>, readonly [string, string]>> = {
  discovery: ['Thử nhiều mùi riêng biệt trước khi mua hũ nến lớn', 'How to test a few scents separately before buying a full-size candle'],
  studio: ['Làm nến của riêng mình dựa trên ký ức, phối mùi và chọn màu sáp', 'Make a candle your own with a memory, scent layers and wax colours'],
  voice: ['Gửi lời chúc thu âm cho người nhận quà quét nghe khi mở hộp', 'Let a gift recipient scan a code to hear a recorded voice greeting'],
  packing: ['Gói hộp giấy đi kèm hoặc nâng cấp bao bì nến làm quà', 'The box that comes with the candle and upgrading to gift packaging'],
  orderTracking: ['Xem đơn của tôi đang ở đâu hoặc chưa nhận được kiện đã mua', 'Track an order that has not arrived'],
  return: ['Đổi hoặc hoàn tiền khi hũ nến bị vỡ nứt trong lúc giao hàng', 'Replacement or refund when the candle arrives cracked or damaged'],
  candleCare: ['Đốt nến an toàn, tỉa bấc và vệ sinh tim nến để tránh khói đen', 'Safe candle use, trimming and cleaning the wick to avoid smoke'],
  storage: ['Cất giữ nến và tránh nắng nhiệt độ cao để nến sạch bụi và giữ mùi', 'Store a candle away from heat and sunlight to reduce dust and protect its scent'],
  voucher: ['Giảm giá đơn mua hũ nến lớn đầu tiên sau bộ thử bằng cùng email', 'Save on the first full-size candle after the discovery set using the same checkout email'],
};

function buildKnowledge(locale: Locale): KnowledgeEntry[] {
  const en = locale === 'en';
  const faq = en ? englishFaqGroups : faqGroups;
  const policies = en ? englishPolicyGroups : policyGroups;
  const facts = supportFacts(locale);
  return [
    ...(Object.keys(facts) as (keyof typeof facts)[]).map(key => {
      const { title, href, answer } = facts[key];
      return { title, href, text: answer, semanticLabel: semanticLabels[key]?.[en ? 1 : 0] };
    }),
    ...faq.flatMap(group => group.items.map(item => ({
      href: '/faq', title: item.title,
      text: item.body.flat().filter(line => line !== 'Ở CUỐI FAQ CÓ THÊM DÒNG:').join(' '),
    }))),
    ...policies.flatMap(group => group.items.filter(item => item.body.length).map(item => ({
      href: `/policies#${group.id}`, title: `${group.title} · ${item.title}`, text: item.body.flat().join(' '),
    }))),
    ...listedProducts.map(product => {
      const translation = englishProducts[product.slug];
      const content = (en && translation) || product;
      const group = getCollection(product.collection)?.name ?? (en ? 'Original Fragrances' : 'Mùi nguyên bản');
      return {
        href: `/product/${product.slug}`, title: (en && translation?.name) || product.name,
        text: `${group}. ${content.description} ${en ? 'Fragrance notes' : 'Các tầng hương'}: ${content.notes.join(' / ')}. ${product.weight}g, ${supportMoney(product.price, locale)}.`,
      };
    }),
  ];
}

export const supportKnowledge = { vi: buildKnowledge('vi'), en: buildKnowledge('en') };
