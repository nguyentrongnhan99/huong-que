import { getPackaging } from './packaging';
import { pricing } from './pricing';
import { normalizeScentText } from './scent-profile';
import { allProducts, legacyProductSlugs } from './mien-huong';

export const studioScents = [
  { id: 'bo-ket', name: 'Bồ kết nướng', color: '#c8a07d', description: 'Ấm và thoảng khói, gợi nồi nước gội đầu của bà.', keywords: ['bồ kết', 'mái tóc', 'gội đầu', 'nhà bà'] },
  { id: 'hoa-buoi', name: 'Hoa bưởi', color: '#e5dfbd', description: 'Hương hoa trắng trong, gợi vườn nhà đầu xuân.', keywords: ['hoa bưởi', 'vỏ bưởi', 'đầu xuân', 'vườn nhà'] },
  { id: 'go-cu', name: 'Gỗ cũ', color: '#ac826b', description: 'Hương gỗ khô ấm, gợi đồ gỗ đã qua nhiều mùa nắng.', keywords: ['gỗ cũ', 'đồ gỗ', 'hiên nhà', 'nếp nhà'] },
  { id: 'tram-huong', name: 'Trầm hương', color: '#b49679', description: 'Hương gỗ sâu với chút khói thơm nhẹ.', keywords: ['trầm', 'bàn thờ', 'ngày rằm', 'hương khói'] },
  { id: 'tra-xanh', name: 'Trà xanh', color: '#b9c19b', description: 'Hương lá trà thanh chát như chén trà nóng đầu ngày.', keywords: ['trà', 'ấm trà', 'trà mạn', 'ông pha'] },
  { id: 'hoa-nhai', name: 'Hoa nhài', color: '#e9e0cc', description: 'Hương hoa trắng mềm, gợi những buổi tối mát lành.', keywords: ['nhài', 'lài', 'hoa trắng', 'trà hoa'] },
  { id: 'hoa-sen', name: 'Hoa sen', color: '#e5bfbe', description: 'Hương thanh mát như lúc đi ngang hồ sen.', keywords: ['sen', 'mùa hè', 'hồ', 'tiếng ve'] },
  { id: 'com-non', name: 'Cốm non', color: '#c5cc94', description: 'Hương lúa non dịu, gợi gói cốm trên lá sen.', keywords: ['cốm', 'lúa non', 'heo may', 'thu chớm'] },
  { id: 'hoa-sua', name: 'Hoa sữa', color: '#e3dec2', description: 'Hương hoa phảng phất trên đường phố vào thu.', keywords: ['hoa sữa', 'hà nội', 'mùa thu', 'tan học'] },
  { id: 'vai-phoi-nang', name: 'Vải phơi nắng', color: '#dfc490', description: 'Hương sạch dịu của tấm chăn vừa hong ngoài hiên.', keywords: ['nắng', 'vải sạch', 'chăn', 'phơi'] },
  { id: 'ca-phe', name: 'Cà phê rang', color: '#ac826c', description: 'Hương rang đậm, gợi quán quen nơi góc phố.', keywords: ['cà phê', 'quán', 'góc phố', 'vỉa hè'] },
  { id: 'cam-que', name: 'Cam và quế', color: '#daa674', description: 'Vỏ cam sáng, quế ngọt ấm như chiều cuối năm.', keywords: ['cam', 'quế', 'gừng', 'mùa đông', 'tết'] },
  { id: 'go-thong', name: 'Gỗ thông', color: '#ad896d', description: 'Hương gỗ ấm gợi căn nhà ngày lạnh.', keywords: ['gỗ thông','đông','bếp lửa'] },
  { id: 'ly-cuc', name: 'Hoa ly và hoa cúc', color: '#e3c899', description: 'Gánh hoa còn ướt sương trong ngõ nhỏ.', keywords: ['hoa ly','hoa cúc','gánh hoa'] },
  { id: 'hoa-dao', name: 'Hoa đào', color: '#dca6b2', description: 'Hương hoa phảng phất với sắc ngọt thanh.', keywords: ['đào','tết','mùa xuân'] },
  { id: 'hoa-mai', name: 'Hoa mai', color: '#e7cb82', description: 'Hương hoa sáng và ấm gợi nắng đầu năm.', keywords: ['hoa mai','đầu năm','tết'] },
  { id: 'cuc-lay-on', name: 'Cúc vàng và lay ơn', color: '#d3b977', description: 'Hương hoa cùng lá xanh của chợ Tết.', keywords: ['cúc vàng','lay ơn','chợ tết'] },
  { id: 'tram-que', name: 'Trầm và quế', color: '#aa826e', description: 'Hương trầm sâu với chút quế ấm.', keywords: ['trầm','quế','giao thừa'] },
  { id: 'tra-sen', name: 'Trà sen', color: '#c0bc9b', description: 'Hương trà ướp sen dịu và trong.', keywords: ['trà sen','mùng một','chén trà'] },
] as const;

export const studioGlazes = [
  { id: 'ivory', name: 'Trắng ngà', color: '#dfd4bd', ink: '#46584b', qr: { ink: '#3c493b', ground: '#cec4ae' } },
  { id: 'straw', name: 'Vàng rơm nhạt', color: '#cfb57e', ink: '#594833', qr: { ink: '#4c3a25', ground: '#d8c293' } },
  { id: 'eel', name: 'Nâu da lươn', color: '#78513e', ink: '#f0d3a1', qr: { ink: '#3f2920', ground: '#ccb29c' } },
  { id: 'betel', name: 'Nâu đỏ trầu', color: '#7A2E1E', ink: '#efd5aa', qr: { ink: '#50271f', ground: '#d7b2a3' } },
  { id: 'moss', name: 'Xanh rêu', color: '#586647', ink: '#ebd3a5', qr: { ink: '#333e2d', ground: '#bfc4a7' } },
  { id: 'celadon', name: 'Xanh men ngọc', color: '#A9BFA0', ink: '#314d47', qr: { ink: '#2e483c', ground: '#becaae' } },
  { id: 'cobalt', name: 'Lam cổ trên men ngà', color: '#e4dfcd', ink: '#1F3A6E', qr: { ink: '#263e62', ground: '#d2cbbb' } },
] as const;

export const studioShapes = [
  { id: 'classic', name: 'Trụ cổ điển', scale: 1 },
  { id: 'low', name: 'Trụ thấp', scale: 0.78 },
] as const;

type StudioPattern = { id: string; name: string; image?: string };

export const studioPatterns = [
  ['sen-thom', 'Sen thơm', 'lotus'],
  ['canh-en', 'Cánh én', 'swallow'],
  ['mua-vang', 'Mùa vàng (bông lúa)', 'rice'],
  ['may-troi', 'Mây trôi', 'cloud'],
  ['nep-nha', 'Nếp nhà', 'home'],
  ['nhanh-hoa', 'Nhành hoa', 'blossom'],
  ['ca-chep', 'Cá chép', 'carp'],
  ['son-thuy', 'Sơn thủy', 'landscape'],
  ['hoa-buoi', 'Hoa bưởi', 'pomelo'],
  ['binh-an', 'Bình An', 'peace'],
  ['sung-tuc', 'Sung Túc', 'prosperity'],
  ['hanh-phuc', 'Hạnh Phúc', 'happiness'],
].map(([id, name, asset]) => ({ id, name, image: `/mien-huong/studio/${asset}.png` }));

// Older cart lines and drafts may still refer to earlier motifs.
const legacyPatterns: StudioPattern[] = [
  { id: 'plain', name: 'Men trơn' },
  { id: 'lotus', name: 'Hoa sen' },
  { id: 'pomelo', name: 'Hoa bưởi' },
  { id: 'bicycle', name: 'Xe đạp' },
  { id: 'chrysanthemum', name: 'Hoa cúc' },
  { id: 'tea', name: 'Ấm trà' },
  { id: 'rice', name: 'Bông lúa' },
  { id: 'strawstack', name: 'Đống rơm' },
  { id: 'kite', name: 'Cánh diều' },
  { id: 'swallow', name: 'Chim én' },
  { id: 'milkflower', name: 'Hoa sữa' },
] as const;

export function getStudioPattern(id: string): StudioPattern | undefined {
  return studioPatterns.find(item=>item.id===id) ?? legacyPatterns.find(item=>item.id===id);
}

export const studioPackagingOptions = [
  { ...getPackaging('standard')!, variants: [
    { id: 'ivory', name: 'Ngà' }, { id: 'red', name: 'Đỏ' }, { id: 'yellow', name: 'Vàng' },
    { id: 'green', name: 'Xanh mạ' }, { id: 'indigo', name: 'Xanh chàm' },
  ] },
  { ...getPackaging('gift')!, variants: [
    { id: 'ceramic', name: 'Gốm Bát Tràng' }, { id: 'ribbon', name: 'Hộp thắt nơ' },
    { id: 'brocade', name: 'Gấm lụa' }, { id: 'lacquer', name: 'Sơn mài' }, { id: 'countryside', name: 'Đồng quê' },
  ] },
];

export function getStudioPackageVariant(packaging: string, variant?: string) {
  return studioPackagingOptions.find(item => item.id === packaging)?.variants.find(item => item.id === variant);
}

export function studioPackagingForEdit(id: string) {
  if (id === 'standard' || !getPackaging(id)) return studioPackagingOptions[0].id;
  return studioPackagingOptions[1].id;
}

export type StickerPlacement = { turn: number; height: number; scale: number };
export const defaultStickerPlacement: StickerPlacement = { turn: .18, height: .54, scale: .72 };

export function normalizeStickerPlacement(placement?: Partial<StickerPlacement>): StickerPlacement {
  return {
    turn: typeof placement?.turn === 'number' && Number.isFinite(placement.turn)
      ? ((placement.turn + .5) % 1 + 1) % 1 - .5 : defaultStickerPlacement.turn,
    height: typeof placement?.height === 'number' && Number.isFinite(placement.height)
      ? Math.min(.94, Math.max(.06, placement.height)) : defaultStickerPlacement.height,
    scale: typeof placement?.scale === 'number' && Number.isFinite(placement.scale)
      ? Math.min(1.45, Math.max(.4, placement.scale)) : defaultStickerPlacement.scale,
  };
}

export type StudioQrPlacement = 'back' | 'label';

export const studioBasePrice = pricing.studio;
export const studioLayers = ['Tầng trên', 'Tầng giữa', 'Tầng dưới'] as const;
export const waxColors = [
  ['white','Trắng sứ','#FAF8F2'], ['ivory','Kem ngà','#EDE1C8'], ['rice','Vàng lúa','#E7CB82'],
  ['lotus','Hồng sen','#DCA6B2'], ['brick','Đỏ gạch','#BD7866'], ['wood','Nâu trầm','#A48670'],
  ['com','Xanh cốm','#BBCB95'], ['moss','Xanh rêu','#879779'], ['jade','Xanh ngọc','#A9C9BA'],
  ['blue','Lam nhạt','#A4B8D0'], ['violet','Tím chiều','#B8A6C6'], ['ash','Xám khói','#B9B7B0'],
].map(([id, name, hex]) => ({id, name, hex}));

export const getWaxColor = (id: string) => waxColors.find(color => color.id === id);
export const getStudioScent = (id: string) => studioScents.find(scent => scent.id === id);
export type WaxLayer = { scentId: string; waxColorId: string };

const skuToScent: Record<string,string> = {
  'huong-toc-nguoi-thuong':'bo-ket', 'tram-thom-nep-nha':'tram-huong',
  'tra-man':'tra-xanh', 'vet-nang-hien-nha':'vai-phoi-nang', 'loc-xuan':'hoa-buoi',
  'ha-sang':'hoa-sen', 'thu-chom':'com-non', 'dong-ve':'go-thong',
  'ganh-hoa-qua-ngo':'ly-cuc', 'huong-goc-pho':'ca-phe', 'hoa-sua-goi-thu':'hoa-sua',
  'dao-hong-don-xuan':'hoa-dao', 'mai-ve-truoc-ngo':'hoa-mai', 'cho-hoa-ngay-tet':'cuc-lay-on',
  'phut-giao-thoi':'tram-que', 'som-mung-mot':'tra-sen',
};
export function toStudioScent(value: string) {
  const slug = Object.hasOwn(legacyProductSlugs, value) ? legacyProductSlugs[value] : value;
  return getStudioScent(slug)?.id ?? (Object.hasOwn(skuToScent, slug) ? skuToScent[slug] : undefined);
}
export function toSampleSlug(id: string) {
  const slug = Object.hasOwn(legacyProductSlugs, id) ? legacyProductSlugs[id] : id;
  const scent = toStudioScent(slug);
  return allProducts.find(product => product.slug === slug && product.mini && product.available)?.slug
    ?? (scent ? allProducts.find(product => product.mini && product.available && toStudioScent(product.slug) === scent)?.slug : undefined);
}

export const recipes = [
  { id:'nha-ba', orderedScentIds:['bo-ket','hoa-buoi','go-cu'], rationale:'Bồ kết và hoa bưởi gợi nồi nước gội đầu, gỗ khép lại bằng hơi ấm của nếp nhà.', allowedOrder:'any', mood:'Ấm cúng', family:'Gỗ và khói' },
  { id:'nha-ba-thanh', orderedScentIds:['bo-ket','hoa-buoi','tra-xanh'], rationale:'Lá trà đem lại nét chát dịu sau bồ kết và hoa bưởi.', allowedOrder:'any', mood:'Tập trung', family:'Trà và cây cỏ' },
  { id:'ho-sen', orderedScentIds:['hoa-sen','tra-xanh','hoa-nhai'], rationale:'Sen dịu, trà thanh và nhài gợi khoảng vườn sau mưa.', allowedOrder:'any', mood:'Thư giãn', family:'Hoa' },
  { id:'vuon-nha', orderedScentIds:['hoa-buoi','hoa-nhai','vai-phoi-nang'], rationale:'Hoa trắng và vải sạch gợi hiên nhà ngày có nắng.', allowedOrder:'any', mood:'Tươi mới', family:'Tươi mát' },
  { id:'thu-ha-noi', orderedScentIds:['hoa-sua','com-non','go-cu'], rationale:'Hoa sữa mở đầu, theo sau là cốm non và nền gỗ ấm.', allowedOrder:'any', mood:'Thư giãn', family:'Trà và cây cỏ' },
  { id:'cuoi-nam', orderedScentIds:['cam-que','tram-huong','go-cu'], rationale:'Cam quế mở sáng rồi lắng xuống cùng trầm và gỗ.', allowedOrder:'fixed', mood:'Ấm cúng', family:'Gỗ và khói' },
  { id:'goc-pho', orderedScentIds:['cam-que','ca-phe','go-cu'], rationale:'Cam quế, cà phê rang và gỗ gợi một góc phố đầu ngày.', allowedOrder:'any', mood:'Tập trung', family:'Ấm ngọt' },
  { id:'hong-va-com', orderedScentIds:['hoa-sen','com-non','tra-xanh'], rationale:'Sen, cốm non và trà thanh gợi một buổi sáng yên.', allowedOrder:'any', mood:'Thư giãn', family:'Trà và cây cỏ' },
  { id:'tet-hoa', orderedScentIds:['hoa-dao','hoa-mai','cuc-lay-on'], rationale:'Ba sắc hoa mỗi nhà thường mang về khi Tết đến.', allowedOrder:'any', mood:'Tươi mới', family:'Hoa' },
  { id:'tet-tra', orderedScentIds:['tra-sen','hoa-buoi','ly-cuc'], rationale:'Hương trà và hoa gợi những buổi tiếp khách đầu năm.', allowedOrder:'any', mood:'Thư giãn', family:'Hoa' },
  { id:'bep-dong', orderedScentIds:['go-thong','tram-que','cam-que'], rationale:'Hơi gỗ ấm, trầm và vỏ cam gợi buổi chiều quây quần.', allowedOrder:'any', mood:'Ấm cúng', family:'Gỗ và khói' },
].map(recipe => ({ ...recipe, status: 'demo' as const, version: 2 }));

export function isStudioRecipe(ids: readonly string[]) {
  return ids.length >= 1 && ids.length <= 3 && ids.every(id => !!getStudioScent(id));
}

// Entries here represent exact layer orders confirmed by the team after burn testing.
const testedRecipeOrders: readonly (readonly string[])[] = [];
export function isTestedStudioRecipe(ids: readonly string[]) {
  return testedRecipeOrders.some(order => ids.length===order.length && ids.every((id,index)=>id===order[index]));
}

export function studioSuggestions(input: { story?: string; family?: string; mood?: string; avoid?: string; count: number }) {
  const story = normalizeScentText(input.story ?? '');
  const wordsToAvoid = normalizeScentText(input.avoid ?? '').split(/[,;]+/).map(value => value.trim()).filter(Boolean);
  const candidates = recipes.flatMap(recipe => {
    const [top, middle, bottom] = recipe.orderedScentIds;
    const choices = input.count===1 ? [[top],[middle],[bottom]] : input.count===2 ? [[top,middle],[top,bottom],[middle,bottom]] : [[top,middle,bottom]];
    return choices.map(ids=>({...recipe, id:ids.join('-'), orderedScentIds:ids}));
  });
  const used = new Set<string>();
  return candidates
    .filter(recipe => recipe.orderedScentIds.every(id => {
      const scent = getStudioScent(id);
      return !wordsToAvoid.some(word=>normalizeScentText([scent?.name, ...scent?.keywords ?? []].join(' ')).includes(word));
    }))
    .map(recipe => {
      const words = recipe.orderedScentIds.flatMap(id=>Array.from(getStudioScent(id)?.keywords ?? []));
      const score = words.filter(word=>story.includes(normalizeScentText(word))).length * 3
        + Number(recipe.family===input.family) * 2 + Number(recipe.mood===input.mood);
      return { recipe, score };
    }).sort((a,b)=>b.score-a.score)
    .filter(({recipe})=>{
      if (used.has(recipe.id)) return false;
      used.add(recipe.id);
      return true;
    }).slice(0,3).map(({recipe})=>recipe);
}

export function isStudioMotif(glaze: string, pattern: string) {
  return studioGlazes.some(item => item.id === glaze) && !!getStudioPattern(pattern);
}

export function getStudioPrice(_patternId: string, packagingId: string) {
  return studioBasePrice + (getPackaging(packagingId)?.price ?? 0);
}
