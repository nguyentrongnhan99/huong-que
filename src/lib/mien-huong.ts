import { pricing } from './pricing';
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
  lights: imageUrl('photo-1602523961358-f9f03dd557db', 1000),
  pottery: imageUrl('photo-1578749556568-bc2c40e68b61', 1000),
  morning: imageUrl('photo-1470252649378-9c29740c9fa8', 1000),
  field: imageUrl('photo-1500382017468-9049fed747ef', 1000),
  flowers: imageUrl('photo-1490750967868-88aa4486c946', 1000),
};

export const collections: ScentCollection[] = [
  {
    slug: 'nep-nha-xua', name: 'Nếp Nhà Xưa',
    concept: 'Ký ức về mái nhà, gia đình và những yêu thương bình dị.',
    description: 'Có những mùi hương chỉ cần thoáng qua cũng đủ đưa ta trở về nhà. Từ mái tóc thơm mùi bồ kết, ấm trà ông pha mỗi sáng đến vệt nắng trên hiên, Nếp Nhà Xưa lưu giữ những khoảnh khắc bình dị mà thân thương của một thời đã qua.',
    emotions: 'Bình yên, thân thuộc, được yêu thương, gắn kết gia đình.',
    visualDirection: 'Nhà Việt truyền thống, mái ngói, hiên nhà, ấm trà, ánh nắng ấm, chất liệu gỗ và gốm.',
    image: photo.candle, color: '#776243',
  },
  {
    slug: 'huong-nien', name: 'Hương Niên',
    concept: 'Bốn mùa, bốn miền cảm xúc.',
    description: 'Mỗi mùa đi qua đều để lại một mùi hương. Hương Niên gom nhặt những dấu ấn của xuân, hạ, thu, đông — từ sắc xanh đầu năm, hương sen ngày hè, cốm non mùa thu đến hơi ấm của những chiều đông quây quần.',
    emotions: 'Hy vọng, thư thái, hoài niệm và sum họp.',
    visualDirection: 'Thiên nhiên Việt Nam qua bốn mùa, lá non, hoa bưởi, hồ sen, đồng lúa, cốm và bếp lửa.',
    image: photo.field, color: '#4c6050',
  },
  {
    slug: 'pho-thi', name: 'Phố Thị',
    concept: 'Những khoảng lặng giữa nhịp sống thành phố.',
    description: 'Giữa những con phố đông người, vẫn có những mùi hương khiến ta muốn chậm lại. Một gánh hoa đi qua ngõ nhỏ, ly cà phê nơi góc phố hay hương hoa sữa trong chiều thu — những điều bình dị tạo nên ký ức về thành phố mình từng sống và từng thương.',
    emotions: 'Hoài niệm, gần gũi, niềm vui nhỏ và sự chậm rãi giữa bộn bề.',
    visualDirection: 'Nhà phố Việt Nam, xe đạp, gánh hoa, quán cà phê vỉa hè, cửa chớp và những con ngõ nhỏ.',
    image: photo.flowers, color: '#4b566c',
  },
  {
    slug: 'tet-sum-vay', name: 'Tết Sum Vầy',
    concept: 'Hương Tết, hương đoàn viên.',
    description: 'Tết không chỉ được nhớ bằng sắc hoa hay những lời chúc, mà còn bằng những mùi hương thân thuộc. Từ cành đào, nhành mai, chợ hoa cuối năm đến nén trầm đêm giao thừa và ấm trà sáng mùng một, Tết Sum Vầy lưu giữ những khoảnh khắc thiêng liêng của ngày trở về.',
    emotions: 'Đoàn viên, sung túc, bình an, hy vọng và khởi đầu mới.',
    visualDirection: 'Đỏ son, vàng kim, hoa đào, hoa mai, chợ hoa, họa tiết truyền thống và không khí Tết Việt.',
    image: photo.lights, color: '#7c4339',
  },
];

type ProductEntry = Omit<SignatureProduct, 'line' | 'weight' | 'images' | 'image' | 'storyUrl' | 'available' | 'mini' | 'packaging'> & {
  mini?: boolean;
  available?: boolean;
  vessel?: string;
  lifestyle?: string;
  gift?: string[];
};

function signature({ vessel = photo.candle, lifestyle = photo.pottery, gift = [], mini = true, available = true, ...entry }: ProductEntry): SignatureProduct {
  return {
    ...entry, line: 'signature', weight: 180, available, mini,
    image: vessel,
    images: [
      { src: vessel, alt: 'Ảnh minh họa nến thơm', kind: 'vessel' },
      { src: lifestyle, alt: 'Ảnh minh họa bối cảnh của mùi hương', kind: 'lifestyle' },
    ],
    packaging: ['standard', 'gift', ...gift.filter(id => id !== 'popup')],
    storyUrl: `/stories/${entry.slug}`,
  };
}

export const products: SignatureProduct[] = [
  signature({
    slug: 'huong-toc-nguoi-thuong', name: 'Hương tóc người thương', collection: 'nep-nha-xua', price: pricing.signature, scent: 'Bồ kết', mini: true,
    description: 'Hương bồ kết nướng, vỏ bưởi và chút hương nhu thoang thoảng.',
    notes: ['Vỏ bưởi, hương nhu', 'Bồ kết nướng', 'Khói nhẹ, gỗ ấm'],
    story: 'Chiều cuối tuần ngày bé, bà nướng bồ kết, bỏ thêm mấy vỏ bưởi rồi nấu nồi nước gội đầu. Khói thơm quyện mùi bưởi bay khắp gian bếp. Gội xong, mái tóc người thương ngan ngát mùi ấy, và mình chỉ muốn dụi đầu vào để thấy bình yên.',
    meaning: 'Sự chăm sóc thầm lặng của người thân; cảm giác được thương, được che chở.',
    jarColor: 'Nâu da lươn', jarPattern: 'Hoa bưởi', gift: ['house'], vessel: photo.candleDetail,
  }),
  signature({
    slug: 'tram-thom-nep-nha', name: 'Trầm thơm nếp nhà', collection: 'nep-nha-xua', price: pricing.signature, scent: 'Trầm hương', mini: true,
    description: 'Trầm hương ấm nồng, gỗ đàn hương và chút khói thơm trầm mặc.',
    notes: ['Khói thơm nhẹ', 'Đàn hương', 'Trầm hương, gỗ ấm'],
    story: 'Mỗi chiều 30 Tết hay ngày rằm, ông thắp nén trầm trên bàn thờ. Khói bay lên chậm rãi, cả nhà bỗng nói khẽ hơn, lòng cũng lắng lại. Mùi trầm ấy là mùi của gốc rễ: nhắc mình dù đi xa vẫn có một nếp nhà để quay về.',
    meaning: 'Sự gắn kết gia đình, lòng biết ơn tổ tiên và sự tĩnh tại.',
    jarColor: 'Nâu đỏ trầu', jarPattern: 'Ấm trà', gift: ['house'], vessel: photo.lights,
  }),
  signature({
    slug: 'tra-man', name: 'Trà mạn', collection: 'nep-nha-xua', price: pricing.signature, scent: 'Trà xanh', mini: true,
    description: 'Hương trà xanh thanh chát, thoảng chút hoa nhài và gỗ khô dịu nhẹ.',
    notes: ['Trà xanh', 'Hoa nhài', 'Gỗ khô dịu'],
    story: 'Sáng nào ông cũng pha ấm trà mạn, rót ra chén nhỏ, hơi nóng bốc lên thơm chát nhẹ. Cả nhà không cần nói nhiều, chỉ ngồi bên nhau nhìn sương trên sân. Một ấm trà, một buổi sáng chậm là đủ.',
    meaning: 'Sự chậm rãi, tỉnh táo và những khoảnh khắc ngồi bên nhau.',
    jarColor: 'Xanh men ngọc', jarPattern: 'Ấm trà', gift: ['house'], lifestyle: photo.morning,
  }),
  signature({
    slug: 'vet-nang-hien-nha', name: 'Vệt nắng hiên nhà', collection: 'nep-nha-xua', price: pricing.signature, scent: 'Cotton và gỗ',
    description: 'Hương nắng ấm trên vải sạch, gỗ cũ và chút hương hoa cỏ dịu dàng.',
    notes: ['Cotton sạch, hoa cỏ', 'Nắng ấm, musk trắng nhẹ', 'Gỗ cũ'],
    story: 'Bà phơi chăn gối ngoài hiên cho kịp nắng. Chiều thu vào, cả nhà ôm chăn mà ngửi cái mùi nắng ấm quyện vải sạch, lẫn mùi gỗ cũ của hiên nhà. Đó là mùi của sự yên tâm, nằm xuống là ngủ ngon.',
    meaning: 'Sự ấm áp, sạch sẽ và an yên của mái nhà.',
    jarColor: 'Vàng rơm nhạt', jarPattern: 'Cánh diều', gift: ['house'], lifestyle: photo.morning,
  }),
  signature({
    slug: 'loc-xuan', name: 'Lộc xuân', collection: 'huong-nien', price: pricing.signature, scent: 'Hoa bưởi', mini: true,
    description: 'Hương lá non, hoa bưởi và chút hương cỏ cây tươi mới trong sớm đầu xuân.',
    notes: ['Lá non, cỏ xanh', 'Hoa bưởi', 'Gỗ nhẹ, musk'],
    story: 'Sáng đầu xuân, mưa phùn vừa tạnh, mẹ ra vườn hái nắm lá non, hoa bưởi nở trắng trước ngõ. Cả nhà thấy lòng nhẹ lên, như mọi điều mới đang bắt đầu. Mùi cỏ cây ấy là mùi của hy vọng.',
    meaning: 'Khởi đầu mới, hy vọng và sự tươi mới.',
    jarColor: 'Xanh men ngọc', jarPattern: 'Hoa bưởi', gift: ['popup'], lifestyle: photo.flowers,
  }),
  signature({
    slug: 'ha-sang', name: 'Hạ sang', collection: 'huong-nien', price: pricing.signature, scent: 'Hoa sen', mini: true,
    description: 'Hương sen thanh mát, hoa nhài và chút hương nắng vàng trên đồng cỏ.',
    notes: ['Nắng, cỏ xanh', 'Sen, hoa nhài', 'Musk trắng'],
    story: 'Hè về, cả xóm rủ nhau ra hồ sen hái hoa, ngồi hiên uống trà ướp sen. Trưa hè nắng vàng đồng cỏ, bên tai tiếng ve. Mùi sen và nhài là mùi của những ngày dài, chậm và mát.',
    meaning: 'Sự thanh mát, thư thái và tuổi thơ nghỉ hè.',
    jarColor: 'Trắng ngà vẽ lam', jarPattern: 'Hoa sen', gift: ['popup'], vessel: photo.candleDetail, lifestyle: photo.field,
  }),
  signature({
    slug: 'thu-chom', name: 'Thu chớm', collection: 'huong-nien', price: pricing.signature, scent: 'Cốm non', mini: true,
    description: 'Hương cốm non và hương lá sen dịu dàng trong gió thu.',
    notes: ['Lá sen', 'Cốm non, lúa non', 'Gỗ trắng, musk nhẹ'],
    story: 'Thu về, mẹ mua gói cốm gói trong lá sen, cả nhà ngồi bên hiên ăn từng nhúm cốm dẻo thơm. Gió heo may thổi qua, mang theo mùi lúa non và lá sen. Một mùi hương nhỏ nhưng rất đúng “hồn Hà Nội”.',
    meaning: 'Sự dịu dàng, hoài niệm và những điều giản dị của mùa thu.',
    jarColor: 'Xanh rêu', jarPattern: 'Bông lúa', gift: ['popup'], lifestyle: photo.field,
  }),
  signature({
    slug: 'dong-ve', name: 'Đông về', collection: 'huong-nien', price: pricing.signature, scent: 'Gỗ thông',
    description: 'Hương gỗ thông ấm, quế dịu và chút hương khói bếp trong chiều đông.',
    notes: ['Quế dịu', 'Gỗ thông', 'Khói bếp, gỗ ấm'],
    story: 'Chiều đông lạnh, cả nhà quây quần quanh bếp lửa, bà đun nồi nước gừng, củi cháy tí tách. Mùi gỗ, mùi quế và khói bếp ấm cả căn nhà. Không cần gì nhiều, chỉ cần được ngồi gần nhau.',
    meaning: 'Sự quây quần và hơi ấm gia đình mùa lạnh.',
    jarColor: 'Nâu da lươn', jarPattern: 'Đống rơm', vessel: photo.lights, lifestyle: photo.morning,
  }),
  signature({
    slug: 'ganh-hoa-qua-ngo', name: 'Gánh hoa qua ngõ', collection: 'pho-thi', price: pricing.signature, scent: 'Hoa ly và hoa cúc',
    description: 'Hương hoa ly, hoa cúc và chút hương lá xanh tươi mát.',
    notes: ['Lá xanh', 'Hoa ly, hoa cúc', 'Musk nhẹ'],
    story: 'Sáng sớm, tiếng rao của cô bán hoa dạo vang cả con ngõ. Gánh hoa ly, cúc, lá xanh còn ướt sương lướt qua cửa nhà. Mua một nhành cắm vào bình, cả căn phòng bỗng thơm lên.',
    meaning: 'Nét đẹp bình dị của phố thị và những niềm vui nhỏ mỗi ngày.',
    jarColor: 'Trắng ngà vẽ lam', jarPattern: 'Hoa cúc', gift: ['shutters'], lifestyle: photo.flowers,
  }),
  signature({
    slug: 'huong-goc-pho', name: 'Hương góc phố', collection: 'pho-thi', price: pricing.signature, scent: 'Cà phê', mini: true,
    description: 'Hương cà phê rang, chút cam bergamot và nốt hương gỗ ấm giữa phố đông.',
    notes: ['Cam bergamot', 'Cà phê rang', 'Gỗ ấm'],
    story: 'Sáng sớm, quán cà phê vỉa hè mở cửa, mùi cà phê rang quyện với cam chanh từ xe nước bên cạnh. Giữa dòng xe đông đúc, cầm ly cà phê đứng một chút là thấy mình chậm lại được.',
    meaning: 'Nhịp sống thành phố và những phút chậm lại giữa bộn bề.',
    jarColor: 'Nâu da lươn', jarPattern: 'Xe đạp', gift: ['shutters'], vessel: photo.candleDetail,
  }),
  signature({
    slug: 'hoa-sua-goi-thu', name: 'Hoa sữa gọi thu', collection: 'pho-thi', price: pricing.signature, scent: 'Hoa sữa', mini: true,
    description: 'Hương hoa thoang thoảng, hòa cùng chút xạ hương và gỗ trắng dịu nhẹ.',
    notes: ['Hoa sữa nhẹ', 'Xạ hương', 'Gỗ trắng'],
    story: 'Tối đầu thu, đi qua con đường hoa sữa nở, mùi thơm thoang thoảng theo gió. Nhớ những buổi tan học đạp xe về, thấy cả thành phố dịu dàng hơn. Mùi hoa sữa là mùi của nhớ nhung, của mùa thu Hà Nội.',
    meaning: 'Hoài niệm, nỗi nhớ và sự dịu dàng của mùa thu phố thị.',
    jarColor: 'Trắng ngà', jarPattern: 'Hoa sữa', gift: ['shutters'], lifestyle: photo.morning,
  }),
  signature({
    slug: 'dao-hong-don-xuan', name: 'Đào hồng đón xuân', collection: 'tet-sum-vay', price: pricing.signature, scent: 'Hoa đào',
    description: 'Hương hoa đào phảng phất, hoa mận và chút hương trái cây ngọt thanh.',
    notes: ['Trái cây ngọt thanh', 'Hoa đào, hoa mận', 'Gỗ nhẹ, musk'],
    story: 'Cuối năm, ba chở cành đào về từ chợ hoa, cả nhà xúm lại cắm bình, tỉa nụ. Hoa đào hé nở là thấy xuân đã sang. Mùi hoa phảng phất cùng chút trái cây ngọt như báo Tết đã gần.',
    meaning: 'Niềm háo hức đón Tết và hơi thở đầu tiên của mùa xuân.',
    jarColor: 'Nâu đỏ trầu', jarPattern: 'Chim én', gift: ['octagon'], lifestyle: photo.flowers,
  }),
  signature({
    slug: 'mai-ve-truoc-ngo', name: 'Mai về trước ngõ', collection: 'tet-sum-vay', price: pricing.signature, scent: 'Hoa mai',
    description: 'Hương hoa mai vàng, cam quýt tươi sáng và chút hương lá non ngày Tết.',
    notes: ['Cam quýt', 'Hoa mai vàng', 'Lá non, gỗ nhẹ'],
    story: 'Mỗi sáng mùng, cành mai trước ngõ nở rộ, nắng xuân vàng ươm. Cả nhà mặc áo mới, bê đĩa quýt ra mời khách. Mùi mai, mùi quýt và nắng là mùi của sự tươi mới, tràn đầy.',
    meaning: 'Sự sung túc, khởi đầu tươi sáng và niềm vui ngày Tết.',
    jarColor: 'Vàng rơm nhạt', jarPattern: 'Chim én', gift: ['octagon'], lifestyle: photo.flowers,
  }),
  signature({
    slug: 'cho-hoa-ngay-tet', name: 'Chợ hoa ngày Tết', collection: 'tet-sum-vay', price: pricing.signature, scent: 'Cúc vàng và lay ơn',
    description: 'Hương cúc vàng, lay ơn và hoa huệ, điểm chút hương lá xanh tươi mới.',
    notes: ['Lá xanh', 'Cúc vàng, lay ơn', 'Hoa huệ, musk'],
    story: 'Chiều 28 Tết, cả nhà rủ nhau ra chợ hoa. Cúc vàng, lay ơn, huệ trắng chen nhau trên những chiếc xe đạp. Mùi hoa quyện tiếng người, náo nhiệt mà vui, là mùi “Tết đã đến rồi”.',
    meaning: 'Không khí náo nức chuẩn bị Tết và niềm vui đi chợ hoa cùng gia đình.',
    jarColor: 'Nâu đỏ trầu', jarPattern: 'Hoa cúc', gift: ['octagon'], lifestyle: photo.flowers,
  }),
  signature({
    slug: 'phut-giao-thoi', name: 'Phút giao thời', collection: 'tet-sum-vay', price: pricing.signature, scent: 'Trầm và quế',
    description: 'Hương trầm ấm, quế dịu và chút hương hoa nhài thoảng trong đêm giao thừa.',
    notes: ['Quế dịu', 'Hoa nhài', 'Trầm hương, gỗ ấm'],
    story: 'Đêm giao thừa, cả nhà ngồi bên mâm cúng, nén trầm thơm, pháo hoa lóe sáng ngoài trời. Giây phút chuyển giao năm cũ sang năm mới, lòng vừa bồi hồi vừa mong chờ. Mùi hương ấy là mùi của sum vầy và hy vọng.',
    meaning: 'Sự sum vầy, bồi hồi và lời cầu mong một năm mới an lành.',
    jarColor: 'Nâu đỏ trầu', jarPattern: 'Bông lúa', gift: ['octagon'], vessel: photo.lights,
  }),
  signature({
    slug: 'som-mung-mot', name: 'Sớm mùng một', collection: 'tet-sum-vay', price: pricing.signature, scent: 'Trà sen', mini: true,
    description: 'Hương trà sen thanh khiết, hoa bưởi và chút cam quýt tươi mát đầu năm.',
    notes: ['Cam quýt', 'Hoa bưởi', 'Trà sen, gỗ trắng'],
    story: 'Sáng mùng một, cả nhà dậy sớm, pha ấm trà sen, nhà cửa sạch sẽ thơm tho. Ngồi bên nhau chúc nhau những lời tốt đẹp, lòng nhẹ như vừa được làm mới. Đó là mùi của một năm mới trong lành.',
    meaning: 'Khởi đầu mới, sự thanh khiết và lời chúc bình an.',
    jarColor: 'Trắng ngà vẽ lam', jarPattern: 'Hoa sen', gift: ['octagon'], lifestyle: photo.morning,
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

const originals = [
  ['bo-ket','Bồ kết nướng',photo.candleDetail,'Nâu da lươn'],
  ['hoa-buoi','Hoa bưởi',photo.flowers,'Trắng ngà'],
  ['go-cu','Gỗ cũ',photo.candle,'Nâu da lươn'],
  ['tram-huong','Trầm hương',photo.lights,'Nâu đỏ trầu'],
  ['tra-xanh','Trà xanh',photo.morning,'Xanh men ngọc'],
  ['hoa-nhai','Hoa nhài',photo.flowers,'Trắng ngà'],
  ['hoa-sen','Hoa sen',photo.field,'Trắng ngà'],
  ['com-non','Cốm non',photo.field,'Xanh rêu'],
  ['hoa-sua','Hoa sữa',photo.flowers,'Trắng ngà'],
  ['vai-phoi-nang','Vải phơi nắng',photo.morning,'Trắng ngà'],
  ['ca-phe','Cà phê rang',photo.candleDetail,'Nâu da lươn'],
  ['go-thong','Gỗ thông',photo.lights,'Xanh rêu'],
  ['hoa-dao','Hoa đào',photo.flowers,'Nâu đỏ trầu'],
  ['hoa-mai','Hoa mai',photo.flowers,'Vàng rơm nhạt'],
] as const;

export const originalProducts = originals.map(([slug, name, lifestyle, jarColor]) => signature({
  ...scentEditorial[slug], slug, name, original: true, collection: '', price: pricing.signature,
  scent: name, meaning: scentEditorial[slug].description, lifestyle, jarColor, jarPattern: 'Men trơn',
  vessel: ['bo-ket','ca-phe','go-cu'].includes(slug) ? photo.candleDetail : photo.candle,
}));

export const allProducts = [...originalProducts, ...products];
export const getCollection = (slug: string) => collections.find(collection => collection.slug === slug);
export const getProduct = (slug: string) => allProducts.find(product => product.slug === slug);

export function normalizeSearch(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/đ/g, 'd').trim();
}
