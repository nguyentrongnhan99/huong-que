import { englishEditorial, englishProducts } from './english-content';
import { faqGroups, policyGroups } from './support-content';
import { englishFaqGroups, englishPolicyGroups } from './support-content-en';
import { collections, getCollection, listedProducts } from './mien-huong';
import { pricing, shippingOptions } from './pricing';
import { getPackaging } from './packaging';
import { studioGlazes, studioPackagingOptions, studioPatterns } from './studio';
import { discoveryVoucher } from './demo-checkout';
import type { Locale } from './locale';

export type SupportSource = { href: string; title: string };
type KnowledgeEntry = SupportSource & { text: string };

function buildKnowledge(locale: Locale) {
  const en = locale === 'en';
  const faq = en ? englishFaqGroups : faqGroups;
  const policies = en ? englishPolicyGroups : policyGroups;
  const entries: KnowledgeEntry[] = [
    {
      href: '/cham-huong', title: 'Chạm Hương · Discovery Set',
      text: `A set costs ${pricing.discovery} VND. Customers choose three different available mini fragrances. It contains three separate 20g white-wax candles in aluminum tins, three wooden stands, and an introduction card. The ${discoveryVoucher.amount} VND voucher is for the first 180g candle order using the checkout email from the discovery set purchase.`,
    },
    {
      href: '/collections', title: 'Gửi Hương · Shop',
      text: `Ready-designed 180g candles. Original Fragrances and four collections: ${collections.map(item => item.name).join(', ')}. Packaging and availability are listed for each product below.`,
    },
    {
      href: '/studio', title: 'Dệt Hương · Memory Studio',
      text: `A customized 180g candle starts at ${pricing.studio} VND. Start from a memory or preferences. Choose one to three scent layers and their wax colors, then glaze and pattern for a single jar shape. Glazes: ${studioGlazes.map(item => item.name).join(', ')}. Patterns: ${studioPatterns.map(item => item.name).join(', ')}. A name, card message and voice greeting are optional. Record or upload a voice greeting, up to 29 seconds. The QR can be on the back of the jar or on a separate tag. The written message is on the card. Packaging: ${studioPackagingOptions.map(item => `${item.name} adds ${item.price} VND`).join(' / ')}. Review the design before adding it to the cart.`,
    },
    {
      href: '/checkout', title: en ? 'Checkout' : 'Đặt hàng',
      text: `Store checkout options: ${shippingOptions.map(item => `${item.name} (${item.fee} VND)`).join(', ')}. Checkout displays a QR with the order reference and amount. Order confirmation and payment status are separate.`,
    },
    {
      href: '/orders/track', title: en ? 'Track an order' : 'Tra cứu đơn hàng',
      text: 'Direct customers to enter their order code and checkout email on the tracking page. After an order is marked delivered, the buyer can review the products they purchased. The chatbot has no access to individual orders.',
    },
    {
      href: '/contact', title: en ? 'Contact Miên Hương' : 'Liên hệ Miên Hương',
      text: 'Contact form or email nenthom@mienhuong.vn. Support hours: Monday–Sunday, 8:00–21:00. Address: 1 Nguyễn Huệ, Quận 1, TP.HCM.',
    },
    {
      href: '/scent-finder', title: en ? 'Find a fragrance' : 'Tìm mùi hương',
      text: 'The scent finder recommends fragrances by scent family, mood, intensity and scents to avoid. Customers can sample eligible scents in Chạm Hương.',
    },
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
      const packaging = product.packaging.map(id => {
        const box = getPackaging(id);
        return box && `${box.name} (+${box.price} VND)`;
      }).filter(Boolean).join(', ');
      return {
        href: `/product/${product.slug}`, title: translation?.name ?? product.name,
        text: `${getCollection(product.collection)?.name ?? 'Original Fragrances'}. ${content.description} Top, middle, base notes: ${content.notes.join(' / ')}. ${product.weight}g, ${product.price} VND. ${product.available ? 'In stock' : 'Unavailable'}. ${product.mini ? 'Available in the discovery set' : 'No mini sample'}. Packaging: ${packaging}.`,
      };
    }),
    {
      href: '/about', title: en ? 'About Miên Hương' : 'Về Miên Hương',
      text: `${englishEditorial.about.mission} ${englishEditorial.about.quality[0]} ${englishEditorial.about.quality[3]}`,
    },
  ];

  return {
    entries,
    prompt: entries.map(({ title, text }, index) => `[${index + 1}] ${title}: ${text}`).join('\n'),
  };
}

export const supportKnowledge = { vi: buildKnowledge('vi'), en: buildKnowledge('en') };
