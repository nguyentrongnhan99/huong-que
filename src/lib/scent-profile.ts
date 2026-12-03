export const scentFamilies = ['Hoa', 'Gỗ và khói', 'Trà và cây cỏ', 'Ấm ngọt', 'Tươi mát'] as const;
export type ScentFamily = typeof scentFamilies[number];

export const moods = ['Thư giãn', 'Ấm cúng', 'Tươi mới', 'Tập trung'] as const;
export const occasions = ['Dùng cho mình', 'Tặng quà'] as const;
export const intensityLabels = { 1: 'Dịu', 2: 'Vừa', 3: 'Đậm' };
export type Intensity = keyof typeof intensityLabels;

type Profile = { family: ScentFamily; intensity: Intensity; mood: typeof moods[number]; gift: boolean };
const profiles: Record<string, Profile> = {
  'huong-toc-nguoi-thuong': {family:'Gỗ và khói',intensity:2,mood:'Ấm cúng',gift:true},
  'tram-thom-nep-nha': {family:'Gỗ và khói',intensity:3,mood:'Ấm cúng',gift:true},
  'tra-man': {family:'Trà và cây cỏ',intensity:1,mood:'Tập trung',gift:false},
  'vet-nang-hien-nha': {family:'Tươi mát',intensity:1,mood:'Thư giãn',gift:false},
  'loc-xuan': {family:'Hoa',intensity:1,mood:'Tươi mới',gift:true},
  'ha-sang': {family:'Hoa',intensity:1,mood:'Thư giãn',gift:false},
  'thu-chom': {family:'Trà và cây cỏ',intensity:1,mood:'Thư giãn',gift:true},
  'dong-ve': {family:'Gỗ và khói',intensity:3,mood:'Ấm cúng',gift:true},
  'ganh-hoa-qua-ngo': {family:'Hoa',intensity:2,mood:'Tươi mới',gift:true},
  'huong-goc-pho': {family:'Ấm ngọt',intensity:3,mood:'Tập trung',gift:false},
  'hoa-sua-goi-thu': {family:'Hoa',intensity:2,mood:'Thư giãn',gift:true},
  'dao-hong-don-xuan': {family:'Hoa',intensity:1,mood:'Tươi mới',gift:true},
  'mai-ve-truoc-ngo': {family:'Tươi mát',intensity:2,mood:'Tươi mới',gift:true},
  'cho-hoa-ngay-tet': {family:'Hoa',intensity:2,mood:'Tươi mới',gift:true},
  'phut-giao-thoi': {family:'Gỗ và khói',intensity:3,mood:'Ấm cúng',gift:true},
  'som-mung-mot': {family:'Trà và cây cỏ',intensity:1,mood:'Thư giãn',gift:true},
};

export function scentProfile(slug: string): Profile {
  return profiles[slug] ?? { family: 'Hoa', intensity: 2, mood: 'Thư giãn', gift: false };
}

export function normalizeScentText(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/đ/g, 'd').trim();
}
