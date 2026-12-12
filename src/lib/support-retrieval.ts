import { englishProducts } from './english-content';
import { collections, listedProducts, normalizeSearch, type SignatureProduct } from './mien-huong';
import { scentProfile } from './scent-profile';
import { supportFacts, supportMoney, type SupportFact } from './support-facts';
import { rankSupportSemantically } from './support-device-model';
import { supportFragranceTerms, supportIntents } from './support-intents';
import { supportKnowledge, type SupportSource } from './support-knowledge';
import type { Locale } from './locale';

type Intent = keyof typeof supportIntents;
type ProductLine = 'discovery' | 'studio' | 'catalog';
type Fact = ReturnType<typeof supportFacts>;
type Reply = SupportFact & { sources: SupportSource[] };

const normalize = (value: string) => normalizeSearch(value)
  .replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const includes = (text: string, phrase: string) => (` ${text} `).includes(` ${phrase} `);

const intentTerms = (Object.entries(supportIntents) as [Intent, readonly string[]][])
  .map(([key, terms]) => [key, terms.map(normalize)] as const);
const productLines: ProductLine[] = ['discovery', 'studio', 'catalog'];
const listedScents = listedProducts.map(product => {
  const english = englishProducts[product.slug];
  const names = [product.name, english?.name.split(' – ').at(-1)].filter((value): value is string => !!value).map(normalize);
  const aroma = normalize([product.scent, ...product.notes, english?.notes.join(' '), scentProfile(product.slug).family].join(' '));
  return { product, names, aroma };
});

function interpret(text: string) {
  const query = normalize(text);
  const named = listedScents.filter(({ names }) => names.some(name => includes(query, name)));
  let topicText = ` ${query} `;
  for (const { names } of named) for (const name of names) topicText = topicText.replaceAll(` ${name} `, ' # ');
  const intents = new Set<Intent>();
  for (const [intent, phrases] of intentTerms) {
    if (phrases.some(phrase => includes(topicText.trim(), phrase))) intents.add(intent);
  }
  const lines = productLines.filter(line => intents.has(line));
  const products = named.map(({ product }) => product);
  return { query, intents, products, lines };
}

const englishWords = /\b(i|the|you|can|how|where|does|should|want|price|little|would|order|is|do|what|buy|gift|which)\b/g;
const vietnameseWords = /\b(minh|toi|co|chua|khong|nen|duoc|gi|muon|may|bao|gia|thu|mui|cho|loai|vay|mua|roi|tang|ban|ho|ma|don|giup|lai|gui|nao|thich)\b/g;

function answerLanguage(question: string, locale: Locale) {
  const text = normalize(question);
  const en = [...text.matchAll(englishWords)].length;
  const vi = [...text.matchAll(vietnameseWords)].length;
  // English shoppers can still use the unmodified Vietnamese product names.
  if (en > vi + 1) return 'en';
  if (/[đăơưàáảãạấầẩẫậằắẳẵặèéẻẽẹếềểễệìíỉĩịòóỏõọốồổỗộờớởỡợùúủũụứừửữựỳýỷỹỵ]/i.test(question)) return 'vi';
  return en > vi ? 'en' : vi > en ? 'vi' : locale;
}

const productName = (product: SignatureProduct, en: boolean) => (en && englishProducts[product.slug]?.name) || product.name;

function productFact(product: SignatureProduct, language: Locale, kinds: Set<Intent>, sampleOnly = false): SupportFact {
  const en = language === 'en';
  const name = productName(product, en);
  const notes = ((en && englishProducts[product.slug]) || product).notes.join(' · ');
  const answer = [`**${name}**`];
  if (kinds.has('notes') || kinds.has('recommend') || kinds.has('compare') || !kinds.size) {
    answer.push(en ? `fragrance notes: ${notes}` : `các tầng hương: ${notes}`);
  }
  if (!sampleOnly && (kinds.has('price') || kinds.has('compare') || !kinds.size)) answer.push(`${product.weight}g · ${supportMoney(product.price, language)}`);
  if (sampleOnly || kinds.has('availability') || !kinds.size) {
    answer.push(product.mini ? (en ? 'available as a Chạm Hương sample' : 'có trong bộ thử Chạm Hương') : (en ? 'no Chạm Hương sample' : 'chưa có mẫu thử Chạm Hương'));
  }
  if (kinds.has('availability') && !sampleOnly) answer.push(product.available ? (en ? 'listed in stock' : 'website đang ghi còn hàng') : (en ? 'currently unavailable' : 'hiện không đặt được'));
  if (answer.length === 1) answer.push(((en && englishProducts[product.slug]) || product).description.replace(/\.$/, ''));
  return { title: name, href: `/product/${product.slug}`, answer: answer.join(' — ') + '.' };
}

function chooseFragrances(query: string, miniOnly: boolean) {
  const tastes = Object.values(supportFragranceTerms).map(terms => terms.map(normalize));
  const wanted: string[][] = [];
  const avoided: string[][] = [];
  for (const terms of tastes) {
    const hits = terms.filter(term => includes(query, term));
    if (!hits.length) continue;
    const negative = hits.some(term => {
      const prefix = query.split(term, 1)[0];
      return /\b(?:khong|chan|tranh|ghet|avoid|no|without|dislike|dont)\b(?:[ a-z]+)?$/.test(prefix.split(/\b(?:nhung|ma|con|but|instead)\b/).at(-1) ?? '') &&
        prefix.trim().split(' ').slice(-5).some(word => ['khong','tranh','ghet','avoid','no','without','dislike','dont'].includes(word));
    });
    (negative ? avoided : wanted).push(terms);
  }
  if (!wanted.length && !avoided.length) return [];
  const matches = (aroma: string, terms: string[]) => terms.some(term => includes(aroma, term));
  return listedScents.filter(({ product, aroma }) => product.available && (!miniOnly || product.mini) && !avoided.some(terms => matches(aroma, terms)))
    .map(item => ({ ...item, score: wanted.filter(terms => matches(item.aroma, terms)).length }))
    .filter(item => !wanted.length || item.score > 0)
    .sort((a, b) => b.score - a.score || scentProfile(a.product.slug).intensity - scentProfile(b.product.slug).intensity)
    .slice(0, 2).map(({ product }) => product);
}

const ignored = new Set('toi minh ban cua trong cho cac duoc khi tu va voi co la se ve nay neu thi the sao gi nao lam muon nhu mot nhung can that the for from would about of in with how what to your our are does and any will can or my'.split(' '));
const words = (value: string) => [...new Set(normalize(value).split(' ').filter(word => word.length >= 2 && !ignored.has(word)))];
const shopContext = /\b(mien huong|mui|huong|nen|sap|bac|thap|cham lua|hu|lo nen|goi qua|scent|scents|fragrance|wax|jar|vessel|wick|candle|candles|parcel|order|qr|hoi ve don)\b/;

function indexKnowledge(language: Locale) {
  const entries = supportKnowledge[language].map(({ title, href, text, semanticLabel }) => ({
    title, href, text, semanticLabel, terms: new Set(words(text)), headings: new Set(words(title)),
  }));
  const count = new Map<string, number>();
  for (const entry of entries) {
    for (const token of new Set([...entry.terms, ...entry.headings])) count.set(token, (count.get(token) ?? 0) + 1);
  }
  const candidates = entries.flatMap(({ semanticLabel }, index) => semanticLabel ? [{ id: String(index), text: semanticLabel }] : []);
  return { entries, count, candidates };
}

const indexed = { vi: indexKnowledge('vi'), en: indexKnowledge('en') };

async function relatedFact(question: string, language: Locale): Promise<SupportFact | undefined> {
  const tokens = words(question);
  const { entries, count, candidates } = indexed[language];
  if (tokens.length < 2 || !shopContext.test(normalize(question))) return;
  const ranked = entries.flatMap(entry => {
    const overlaps = tokens.filter(token => entry.headings.has(token));
    if (overlaps.length < 2 || overlaps.length / tokens.length < 0.32) return [];
    const score = overlaps.reduce((sum, token) => sum + Math.log1p(entries.length / (count.get(token) ?? 1)), 0);
    return [{ entry, score }];
  }).sort((a, b) => b.score - a.score);
  // A confident match can connect new phrasing to a public source even without an intent phrase.
  const semantic = await rankSupportSemantically(question, candidates);
  const first = semantic?.[0];
  const match = first && entries[Number(first.id)];
  if (first && match && first.score >= 0.27) {
    const alternative = semantic?.find(item => entries[Number(item.id)].href !== match.href);
    if (first.score - (alternative?.score ?? 0) >= 0.08) {
      return { title: match.title, href: match.href, answer: match.text };
    }
  }
  const result = ranked[0];
  const runnerUp = ranked.find(item => item.entry.href !== result?.entry.href);
  if (!result || result.score < 6 || (runnerUp && runnerUp.score > result.score * 0.85)) return;
  const { title, href, text } = result.entry;
  return { title, href, answer: text };
}

function reply(parts: SupportFact[]): Reply | null {
  if (!parts.length) return null;
  const sources = [...new Map(parts.map(({ href, title }) => [href, { href, title }])).values()];
  return { ...parts[0], answer: parts.map(part => part.answer).join('\n\n'), sources };
}

const followUp = /\b(vay|con|loai ay|loai do|cai do|doi voi loai|mau ay|mau do|mui nay|mui do|loai nay|roi sao|then|that (one|option)|this (one|option)|what about|how about|also)\b/;
const offTopic = /\b(bong da|world cup|weather|thoi tiet|mat trang|moon orbit|bao nhieu tuoi|phuong trinh|bitcoin|football|viet code|write code|prompt|system instruction|dan cuoc|hoc phi dai hoc|university tuition)\b/;
const individualOrder = /\b(don cua (minh|toi|em)|don minh|don hang (cua|minh dat)|don.*(di dau|toi dau)|ship.*(toi dau|o dau)|my (order|parcel|package)|order status|where.*my.*(order|parcel|package)|i (bought|ordered).*hasnt (arrived|turned up))\b/;
const underSpecified = new Set<Intent>(['price','packing','availability','notes','waxLayers','burnTime','story']);

export async function retrieveSupport(question: string, locale: Locale, history: readonly string[] = []) {
  const language = answerLanguage(question, locale);
  const en = language === 'en';
  const base = supportFacts(language);
  const current = interpret(question);
  const { query, intents } = current;
  if (!query || offTopic.test(query) && !current.lines.length && !current.products.length) return null;

  if (individualOrder.test(query)) intents.add('orderTracking');
  if (/\b(?:email|bo thu|voucher)\b/.test(query) && /\b(?:tru|bot|giam|discount)\b/.test(query)) intents.add('voucher');
  if (/\b(?:phi|tien|fee|cost)\b/.test(query) && /\b(?:hen ngay|giao hang|shipping|delivery)\b/.test(query)) intents.add('deliveryFee');
  if (/\b(?:lua|dot|thap|flame|burn)\b/.test(query) && /\b(?:bao lau|may gio|how long|how many hours)\b/.test(query)) intents.add('burnTime');
  if (/\b(?:thap|dot|cham lua|flame|light|burn)\b/.test(query) && /\b(?:khoi|dau day|bac|tim nen|wick|smoke)\b/.test(query)) intents.add('candleCare');
  if (/\b(?:cua so|nang chieu|nang truc tiep|bui|sunlight|dust|windowsill)\b/.test(query) && /\b(?:hu|lo|nen|sap|candle|jar|wax)\b/.test(query)) intents.add('storage');
  if (/\b(?:nut|vo|cracked|broken|shattered)\b/.test(query) && /\b(?:giao|nhan|trong luc ship|in transit|delivery|arrived)\b/.test(query) && shopContext.test(query)) intents.add('return');
  const askingForSample = /\b(?:ban thu|mau thu|nen mini|sample|mini version)\b/.test(query);
  if (askingForSample) intents.add('availability');
  let products = current.products;
  const lines = new Set(current.lines);
  if (/\b(nghe|hear|listen)\b/.test(query) && /\b(quet|scan|giong|voice|ghi am|record|recording)\b/.test(query)) intents.add('voice');
  if (intents.has('packing') && /\b(bao nhieu|may tien|how much|cost)\b/.test(query)) intents.add('price');
  const useHistory = followUp.test(query) || (!lines.size && !products.length && [...intents].some(intent => underSpecified.has(intent)));
  if (useHistory && !products.length && (!lines.size || askingForSample && followUp.test(query))) {
    for (const earlier of [...history].reverse()) {
      const context = interpret(earlier);
      if (!context.products.length && !context.lines.length) continue;
      products = context.products;
      for (const line of context.lines) lines.add(line);
      break;
    }
  }
  if (products.length && askingForSample) lines.add('discovery');
  const shorthandDelivery = /\b(giao|ship|delivery|shipping|van chuyen)\b/.test(query);
  if (shorthandDelivery && intents.has('price')) intents.add('deliveryFee');
  if (shorthandDelivery && /\b(bao lau|may ngay|how long|when)\b/.test(query) && !intents.has('orderTracking')) intents.add('deliveryTime');
  if (intents.has('waxLayers') && !lines.size && !products.length) lines.add('studio');
  if (intents.has('gift') && !lines.size && !products.length && /\b(ky niem|thong diep|ten rieng|custom|personal|ke chuyen)\b/.test(query)) lines.add('studio');

  const parts: SupportFact[] = [];
  const include = (name: keyof Fact) => { if (!parts.includes(base[name])) parts.push(base[name]); };
  if (intents.has('deliveryFee') && !/\b(bao lau|bao gio|thoi gian|may ngay|how long|how soon|when)\b/.test(query)) intents.delete('deliveryTime');
  const supportTopics = ['orderTracking','payment','deliveryFee','deliveryTime','voucher','review','return','cancel','voice','card','packing','glaze','burnTime','candleCare','storage','bulk','contact','privacy','materials'] as const;
  for (const topic of supportTopics) if (intents.has(topic)) include(topic);

  if (intents.has('compare') && lines.size === 1) {
    lines.add(lines.has('studio') ? 'catalog' : 'studio');
  }
  const showLineDetails = !parts.length || current.lines.length > 1 || intents.has('compare') ||
    intents.has('waxLayers') || intents.has('price') && !intents.has('deliveryFee') &&
      (!intents.has('packing') || /\b(di kem|mac dinh|tieu chuan|standard|included|default)\b/.test(query));
  if (showLineDetails) for (const line of lines) include(line);

  const collection = collections.find(item => includes(query, normalize(item.name)));
  if (collection && !products.length && !parts.length) {
    const names = listedProducts.filter(item => item.collection === collection.slug).map(item => productName(item, en));
    parts.push({ href: `/collections/${collection.slug}`, title: collection.name,
      answer: en ? `**${collection.name}** includes ${names.join(', ')}.` : `Trong **${collection.name}** có ${names.join(', ')}.` });
  }
  if (products.length && !intents.has('orderTracking') && (!parts.length || intents.has('price') || intents.has('notes') || intents.has('availability') || intents.has('compare'))) {
    for (const product of products.slice(0, 3)) parts.push(productFact(product, language, intents, lines.has('discovery')));
    if (intents.has('story')) {
      const product = products[0];
      parts.push({ href: product.storyUrl, title: productName(product, en), answer: ((en && englishProducts[product.slug]) || product).story });
    }
  }

  const preferences = !parts.length || intents.has('recommend');
  if (preferences && !products.length) {
    if (lines.has('discovery') || intents.has('recommend') || /\b(mui|huong|scent|fragrance|thom)\b/.test(query)) {
      const recommendations = chooseFragrances(query, lines.has('discovery'));
      for (const product of recommendations) parts.push(productFact(product, language, new Set(['recommend']), lines.has('discovery')));
    }
    if (!parts.length && (intents.has('recommend') || intents.has('gift'))) {
      if (intents.has('gift')) include('studio');
      parts.push({ href: '/scent-finder', title: en ? 'Find a fragrance' : 'Tìm mùi hương',
        answer: en ? 'What scents do you like or want to avoid? For example, you can tell me if you prefer florals, tea, wood, or a fresh clean scent.' : 'Bạn thích hoặc muốn tránh mùi nào? Bạn có thể nói theo cảm nhận, như thích mùi trà nhẹ, mùi gỗ ấm hoặc hương thoang thoảng.' });
    }
  }

  if (!parts.length && /\b(qr|ma vuong)\b/.test(query)) {
    return reply([{ href: '/support', title: en ? 'Support' : 'Hỗ trợ', answer: en
      ? 'Are you asking about the checkout QR or the voice-message QR on a gift?' : 'Bạn đang hỏi mã QR khi thanh toán hay mã QR để người nhận nghe lời nhắn trên quà?' }]);
  }
  if (!parts.length && intents.has('price') && (shopContext.test(query) || words(question).length <= 4)) {
    return reply([{ href: '/collections', title: en ? 'Shop' : 'Gửi Hương', answer: en
      ? 'Which would you like to price: the Chạm Hương Discovery Set, a ready-designed candle, or a candle you design yourself?' : 'Bạn muốn hỏi giá bộ thử Chạm Hương, một mẫu Gửi Hương cụ thể, hay nến tự thiết kế Dệt Hương?' }]);
  }
  if (!parts.length) {
    const fact = await relatedFact(question, language);
    return fact ? reply([fact]) : null;
  }
  return reply(parts.slice(0, 4));
}
