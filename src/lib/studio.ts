import { getPackaging } from './packaging';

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
] as const;

export const studioGlazes = [
  { id: 'ivory', name: 'Trắng ngà', color: '#dfd4bd', ink: '#46584b' },
  { id: 'straw', name: 'Vàng rơm nhạt', color: '#cfb57e', ink: '#594833' },
  { id: 'eel', name: 'Nâu da lươn', color: '#78513e', ink: '#f0d3a1' },
  { id: 'betel', name: 'Nâu đỏ trầu', color: '#8a4c3c', ink: '#efd5aa' },
  { id: 'moss', name: 'Xanh rêu', color: '#586647', ink: '#ebd3a5' },
  { id: 'celadon', name: 'Xanh men ngọc', color: '#95ae99', ink: '#314d47' },
  { id: 'cobalt', name: 'Trắng ngà vẽ lam', color: '#e4dfcd', ink: '#304a74' },
] as const;

export const studioPatterns = [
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

export const studioBasePrice = 389_000;
export const studioLayers = [
  { name: 'Tầng trên', role: 'Mở đầu câu chuyện' },
  { name: 'Tầng giữa', role: 'Phần tiếp nối' },
  { name: 'Tầng dưới', role: 'Phần kết thúc' },
] as const;

// Combinations validated by the product team can be restricted here without changing the Studio or checkout.
const excludedPairs: readonly (readonly [string, string])[] = [];

export function getStudioScent(id: string) {
  return studioScents.find(scent => scent.id === id);
}

export function isStudioRecipe(scentIds: readonly string[]) {
  return scentIds.length === 3
    && new Set(scentIds).size === 3
    && scentIds.every(id => getStudioScent(id))
    && !excludedPairs.some(pair => pair.every(id => scentIds.includes(id)));
}

export function getStudioPrice(_patternId: string, packagingId: string) {
  return studioBasePrice + (getPackaging(packagingId)?.price ?? 0);
}

function normalizeStory(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/đ/g, 'd')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

export function recommendStudioScents(story: string) {
  const normalized = ` ${normalizeStory(story.toLowerCase())} `;
  const ranked = studioScents.map(scent => ({
    scent,
    matches: scent.keywords.filter(keyword => normalized.includes(` ${normalizeStory(keyword)} `)),
  })).sort((a, b) => b.matches.length - a.matches.length);

  for (let first = 0; first < ranked.length - 2; first++) {
    for (let second = first + 1; second < ranked.length - 1; second++) {
      for (let third = second + 1; third < ranked.length; third++) {
        const recommendation = [ranked[first], ranked[second], ranked[third]];
        if (isStudioRecipe(recommendation.map(({ scent }) => scent.id))) return recommendation;
      }
    }
  }
  return [];
}
