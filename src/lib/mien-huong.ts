import { pricing } from './pricing';
import { collectionEditorial } from './collection-editorial';
import { imageUrl } from './data';
import { scentEditorial } from './scent-editorial';

export type ScentCollection = {
  slug: string;
  name: string;
  concept: string;
  description: string;
  emotions: string;
  visualDirection: string;
  image: string;
  color: string;
};

type ProductImage = { src: string; alt: string; kind: 'vessel' | 'lifestyle' | 'packaging' };

export type SignatureProduct = {
  slug: string;
  name: string;
  collection: string;
  line: 'signature';
  price: number;
  weight: number;
  scent: string;
  description: string;
  story: string;
  meaning: string;
  notes: [string, string, string];
  jarColor: string;
  jarPattern: string;
  image: string;
  images: ProductImage[];
  packaging: string[];
  available: boolean;
  mini: boolean;
  original?: boolean;
  storyUrl: string;
};

const photo = {
  candle: imageUrl('photo-1603006905003-be475563bc59', 1000),
  candleDetail: imageUrl('photo-1602874801007-bd458bb1b8b6', 1000),
};

const catalogImage = (slug: string) => '/mien-huong/catalog/' + slug + '.webp';

export const collections: ScentCollection[] = [
  {
    slug: 'nep-nha-xua', name: 'Nếp Nhà Xưa',
    concept: 'Ký ức về mái nhà, gia đình và những yêu thương bình dị.',
    description: 'Có những mùi hương chỉ cần thoáng qua cũng đủ đưa ta trở về nhà. Từ mái tóc thơm mùi bồ kết, ấm trà ông pha mỗi sáng đến vệt nắng trên hiên, Nếp Nhà Xưa lưu giữ những khoảnh khắc bình dị mà thân thương của một thời đã qua.',
    emotions: 'Bình yên, thân thuộc, được yêu thương, gắn kết gia đình.',
    visualDirection: 'Nhà Việt truyền thống, mái ngói, hiên nhà, ấm trà, ánh nắng ấm, chất liệu gỗ và gốm.',
    image: catalogImage('collection-nep-nha-xua'), color: '#776243',
  },
  {
    slug: 'huong-nien', name: 'Hương Niên',
    concept: 'Bốn mùa, bốn miền cảm xúc.',
    description: 'Mỗi mùa đi qua đều để lại một mùi hương. Hương Niên gom nhặt những dấu ấn của xuân, hạ, thu, đông — từ sắc xanh đầu năm, hương sen ngày hè, cốm non mùa thu đến hơi ấm của những chiều đông quây quần.',
    emotions: 'Hy vọng, thư thái, hoài niệm và sum họp.',
    visualDirection: 'Thiên nhiên Việt Nam qua bốn mùa, lá non, hoa bưởi, hồ sen, đồng lúa, cốm và bếp lửa.',
    image: catalogImage('collection-huong-nien'), color: '#4c6050',
  },
  {
    slug: 'pho-thi', name: 'Phố Thị',
    concept: 'Những khoảng lặng giữa nhịp sống thành phố.',
    description: 'Giữa những con phố đông người, vẫn có những mùi hương khiến ta muốn chậm lại. Một gánh hoa đi qua ngõ nhỏ, ly cà phê nơi góc phố hay hương hoa sữa trong chiều thu — những điều bình dị tạo nên ký ức về thành phố mình từng sống và từng thương.',
    emotions: 'Hoài niệm, gần gũi, niềm vui nhỏ và sự chậm rãi giữa bộn bề.',
    visualDirection: 'Nhà phố Việt Nam, xe đạp, gánh hoa, quán cà phê vỉa hè, cửa chớp và những con ngõ nhỏ.',
    image: catalogImage('collection-pho-thi'), color: '#4b566c',
  },
  {
    slug: 'tet-sum-vay', name: 'Tết Sum Vầy',
    concept: 'Hương Tết, hương đoàn viên.',
    description: 'Tết không chỉ được nhớ bằng sắc hoa hay những lời chúc, mà còn bằng những mùi hương thân thuộc. Từ cành đào, nhành mai, chợ hoa cuối năm đến nén trầm đêm giao thừa và ấm trà sáng mùng một, Tết Sum Vầy lưu giữ những khoảnh khắc thiêng liêng của ngày trở về.',
    emotions: 'Đoàn viên, sung túc, bình an, hy vọng và khởi đầu mới.',
    visualDirection: 'Đỏ son, vàng kim, hoa đào, hoa mai, chợ hoa, họa tiết truyền thống và không khí Tết Việt.',
    image: catalogImage('collection-tet-sum-vay'), color: '#7c4339',
  },
];

type ProductEntry = Omit<SignatureProduct, 'line' | 'weight' | 'images' | 'image' | 'storyUrl' | 'available' | 'mini' | 'packaging'> & {
  mini?: boolean;
  available?: boolean;
  vessel?: string;
  gift?: string[];
};

function signature({ vessel = photo.candle, gift = [], mini = true, available = true, ...entry }: ProductEntry): SignatureProduct {
  return {
    ...entry, line: 'signature', weight: 180, available, mini,
    image: vessel,
    images: [{ src: vessel, alt: 'Nến ' + entry.name, kind: 'vessel' }],
    packaging: ['standard', 'gift', ...gift.filter(id => id !== 'popup')],
    storyUrl: `/stories/${entry.slug}`,
  };
}

function collectionCandle(entry: Omit<ProductEntry, 'description' | 'story' | 'notes' | 'vessel'>) {
  return signature({ ...entry, ...collectionEditorial[entry.slug], vessel: catalogImage(entry.slug) });
}

export const products: SignatureProduct[] = [
  collectionCandle({
    slug: 'huong-toc-nguoi-thuong', name: 'Hương tóc người thương', collection: 'nep-nha-xua', price: pricing.signature, scent: 'Bồ kết', mini: true,
    meaning: 'Sự chăm sóc thầm lặng của người thân; cảm giác được thương, được che chở.',
    jarColor: 'Nâu da lươn', jarPattern: 'Hoa bưởi', gift: ['house'],
  }),
  collectionCandle({
    slug: 'tram-thom-nep-nha', name: 'Trầm thơm nếp nhà', collection: 'nep-nha-xua', price: pricing.signature, scent: 'Trầm hương', mini: true,
    meaning: 'Sự gắn kết gia đình, lòng biết ơn tổ tiên và sự tĩnh tại.',
    jarColor: 'Nâu đỏ trầu', jarPattern: 'Ấm trà', gift: ['house'],
  }),
  collectionCandle({
    slug: 'tra-man', name: 'Trà mạn', collection: 'nep-nha-xua', price: pricing.signature, scent: 'Trà xanh', mini: true,
    meaning: 'Sự chậm rãi, tỉnh táo và những khoảnh khắc ngồi bên nhau.',
    jarColor: 'Xanh men ngọc', jarPattern: 'Ấm trà', gift: ['house'],
  }),
  collectionCandle({
    slug: 'vet-nang-hien-nha', name: 'Vệt nắng hiên nhà', collection: 'nep-nha-xua', price: pricing.signature, scent: 'Cotton và gỗ',
    meaning: 'Sự ấm áp, sạch sẽ và an yên của mái nhà.',
    jarColor: 'Vàng rơm nhạt', jarPattern: 'Cánh diều', gift: ['house'],
  }),
  collectionCandle({
    slug: 'loc-xuan', name: 'Lộc xuân', collection: 'huong-nien', price: pricing.signature, scent: 'Hoa bưởi', mini: true,
    meaning: 'Khởi đầu mới, hy vọng và sự tươi mới.',
    jarColor: 'Xanh men ngọc', jarPattern: 'Hoa bưởi', gift: ['popup'],
  }),
  collectionCandle({
    slug: 'ha-sang', name: 'Hạ sang', collection: 'huong-nien', price: pricing.signature, scent: 'Hoa sen', mini: true,
    meaning: 'Sự thanh mát, thư thái và tuổi thơ nghỉ hè.',
    jarColor: 'Trắng ngà vẽ lam', jarPattern: 'Hoa sen', gift: ['popup'],
  }),
  collectionCandle({
    slug: 'thu-chom', name: 'Thu chớm', collection: 'huong-nien', price: pricing.signature, scent: 'Cốm non', mini: true,
    meaning: 'Sự dịu dàng, hoài niệm và những điều giản dị của mùa thu.',
    jarColor: 'Xanh rêu', jarPattern: 'Bông lúa', gift: ['popup'],
  }),
  collectionCandle({
    slug: 'dong-ve', name: 'Đông về', collection: 'huong-nien', price: pricing.signature, scent: 'Gỗ thông',
    meaning: 'Sự quây quần và hơi ấm gia đình mùa lạnh.',
    jarColor: 'Nâu da lươn', jarPattern: 'Đống rơm',
  }),
  collectionCandle({
    slug: 'ganh-hoa-qua-ngo', name: 'Gánh hoa qua ngõ', collection: 'pho-thi', price: pricing.signature, scent: 'Hoa ly và hoa cúc',
    meaning: 'Nét đẹp bình dị của phố thị và những niềm vui nhỏ mỗi ngày.',
    jarColor: 'Trắng ngà vẽ lam', jarPattern: 'Hoa cúc', gift: ['shutters'],
  }),
  collectionCandle({
    slug: 'huong-goc-pho', name: 'Hương góc phố', collection: 'pho-thi', price: pricing.signature, scent: 'Cà phê', mini: true,
    meaning: 'Nhịp sống thành phố và những phút chậm lại giữa bộn bề.',
    jarColor: 'Nâu da lươn', jarPattern: 'Xe đạp', gift: ['shutters'],
  }),
  collectionCandle({
    slug: 'hoa-sua-goi-thu', name: 'Hoa sữa gọi thu', collection: 'pho-thi', price: pricing.signature, scent: 'Hoa sữa', mini: true,
    meaning: 'Hoài niệm, nỗi nhớ và sự dịu dàng của mùa thu phố thị.',
    jarColor: 'Trắng ngà', jarPattern: 'Hoa sữa', gift: ['shutters'],
  }),
  collectionCandle({
    slug: 'dao-hong-don-xuan', name: 'Đào hồng đón xuân', collection: 'tet-sum-vay', price: pricing.signature, scent: 'Hoa đào',
    meaning: 'Niềm háo hức đón Tết và hơi thở đầu tiên của mùa xuân.',
    jarColor: 'Nâu đỏ trầu', jarPattern: 'Chim én', gift: ['octagon'],
  }),
  collectionCandle({
    slug: 'mai-ve-truoc-ngo', name: 'Mai về trước ngõ', collection: 'tet-sum-vay', price: pricing.signature, scent: 'Hoa mai',
    meaning: 'Sự sung túc, khởi đầu tươi sáng và niềm vui ngày Tết.',
    jarColor: 'Vàng rơm nhạt', jarPattern: 'Chim én', gift: ['octagon'],
  }),
  collectionCandle({
    slug: 'cho-hoa-ngay-tet', name: 'Chợ hoa ngày Tết', collection: 'tet-sum-vay', price: pricing.signature, scent: 'Cúc vàng và lay ơn',
    meaning: 'Không khí náo nức chuẩn bị Tết và niềm vui đi chợ hoa cùng gia đình.',
    jarColor: 'Nâu đỏ trầu', jarPattern: 'Hoa cúc', gift: ['octagon'],
  }),
  collectionCandle({
    slug: 'phut-giao-thoi', name: 'Phút giao thời', collection: 'tet-sum-vay', price: pricing.signature, scent: 'Trầm và quế',
    meaning: 'Sự sum vầy, bồi hồi và lời cầu mong một năm mới an lành.',
    jarColor: 'Nâu đỏ trầu', jarPattern: 'Bông lúa', gift: ['octagon'],
  }),
  collectionCandle({
    slug: 'som-mung-mot', name: 'Sớm mùng một', collection: 'tet-sum-vay', price: pricing.signature, scent: 'Trà sen', mini: true,
    meaning: 'Khởi đầu mới, sự thanh khiết và lời chúc bình an.',
    jarColor: 'Trắng ngà vẽ lam', jarPattern: 'Hoa sen', gift: ['octagon'],
  }),
];

export const legacyProductSlugs: Record<string, string> = {
  'hoa-sua-ha-noi': 'hoa-sua-goi-thu',
  'bo-ket-mai-toc-ba': 'huong-toc-nguoi-thuong',
  'sen-ben-nuoc': 'ha-sang',
  'tram-chieu-tet': 'phut-giao-thoi',
  'com-mua-thu': 'thu-chom',
  'buoi-vuon-nha': 'loc-xuan',
};

type Original = readonly [slug: string, name: string, jarColor: string];

const originals: Original[] = [
  ['bo-ket', 'Bồ kết nướng', 'Nâu da lươn'],
  ['hoa-buoi', 'Hoa bưởi', 'Trắng ngà'],
  ['go-cu', 'Gỗ cũ', 'Nâu da lươn'],
  ['tram-huong', 'Trầm hương', 'Nâu đỏ trầu'],
  ['tra-xanh', 'Trà xanh', 'Xanh men ngọc'],
  ['hoa-nhai', 'Hoa nhài', 'Trắng ngà'],
  ['hoa-sen', 'Hoa sen', 'Trắng ngà'],
  ['com-non', 'Cốm non', 'Xanh rêu'],
  ['hoa-sua', 'Hoa sữa', 'Trắng ngà'],
  ['vai-phoi-nang', 'Vải phơi nắng', 'Trắng ngà'],
];

const legacyOriginals: Original[] = [
  ['ca-phe', 'Cà phê rang', 'Nâu da lươn'],
  ['go-thong', 'Gỗ thông', 'Xanh rêu'],
  ['hoa-dao', 'Hoa đào', 'Nâu đỏ trầu'],
  ['hoa-mai', 'Hoa mai', 'Vàng rơm nhạt'],
];

function originalCandle([slug, name, jarColor]: Original, vessel: string) {
  const editorial = scentEditorial[slug];
  return signature({
    ...editorial, slug, name, original: true, collection: '', price: pricing.signature,
    scent: name, meaning: editorial.description, jarColor, jarPattern: 'Men trơn', vessel,
  });
}

export const originalProducts = originals.map(entry => originalCandle(entry, catalogImage(entry[0])));
export const listedProducts = [...originalProducts, ...products];
// Keep older 180 g URLs, kit scent identifiers and saved cart lines resolvable.
export const allProducts = [
  ...originalProducts,
  ...legacyOriginals.map(entry => originalCandle(entry, entry[0] === 'ca-phe' ? photo.candleDetail : photo.candle)),
  ...products,
];
export const getCollection = (slug: string) => collections.find(collection => collection.slug === slug);
export const getProduct = (slug: string) => allProducts.find(product => product.slug === slug);

export function normalizeSearch(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/đ/g, 'd').trim();
}
