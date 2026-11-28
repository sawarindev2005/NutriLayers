import type { Lang, LocalizedText } from './types';

/**
 * Tiny translation dictionary. Add a key in BOTH languages.
 * Food/ingredient names are not here — they live in the food JSON (`name.th`, `name.en`).
 */
const dict = {
  appTagline: { th: 'แยกชั้นอาหาร ดูโภชนาการทีละชั้น', en: 'Peel food apart, layer by layer' },
  explode: { th: 'แยกส่วนประกอบ', en: 'Explode' },
  assemble: { th: 'ประกอบกลับ', en: 'Assemble' },
  menu: { th: 'เมนู', en: 'Menu' },
  layers: { th: 'ส่วนประกอบ', en: 'Ingredients' },
  layersHint: { th: 'คลิกชิ้นส่วนในโมเดล หรือเลือกจากรายการนี้', en: 'Click a part in 3D or pick one here' },
  nutrition: { th: 'โภชนาการ', en: 'Nutrition' },
  selectPrompt: { th: 'เลือกชิ้นส่วนเพื่อดูค่าโภชนาการ', en: 'Select a part to see its nutrition' },
  totalTitle: { th: 'รวมทั้งจาน', en: 'Whole dish' },
  weight: { th: 'น้ำหนัก', en: 'Weight' },
  energy: { th: 'พลังงาน', en: 'Energy' },
  kcal: { th: 'kcal', en: 'kcal' },
  protein: { th: 'โปรตีน', en: 'Protein' },
  carbs: { th: 'คาร์โบไฮเดรต', en: 'Carbs' },
  fat: { th: 'ไขมัน', en: 'Fat' },
  sugar: { th: 'น้ำตาล', en: 'Sugar' },
  fiber: { th: 'ใยอาหาร', en: 'Fiber' },
  sodiumMg: { th: 'โซเดียม', en: 'Sodium' },
  energySplit: { th: 'สัดส่วนพลังงานจาก', en: 'Energy from' },
  dvTitle: { th: '% ของปริมาณแนะนำต่อวัน (2,000 kcal)', en: '% Daily Value (2,000 kcal diet)' },
  dvSugarNote: {
    th: '* น้ำตาลเทียบกับเกณฑ์น้ำตาลที่เติมเพิ่ม 50 กรัม/วัน (ค่าอ้างอิงคร่าว ๆ)',
    en: '* Sugar compared with the 50 g/day added-sugar value (rough reference)',
  },
  quantity: { th: 'ปริมาณ', en: 'Quantity' },
  increase: { th: 'เพิ่ม', en: 'Increase' },
  decrease: { th: 'ลด', en: 'Decrease' },
  reset: { th: 'คืนค่าเริ่มต้น', en: 'Reset' },
  removed: { th: 'ไม่ใส่', en: 'none' },
  source: { th: 'แหล่งข้อมูล', en: 'Source' },
  unverified: { th: 'ยังไม่ยืนยัน', en: 'Unverified' },
  unverifiedHint: {
    th: 'ค่านี้ยังไม่ได้ตรวจยืนยันกับแหล่งข้อมูลโดยตรง',
    en: 'This value has not been confirmed against the source',
  },
  close: { th: 'ปิด', en: 'Close' },
  loading3d: { th: 'กำลังโหลดฉาก 3D…', en: 'Loading 3D scene…' },
  noWebgl: {
    th: 'อุปกรณ์หรือเบราว์เซอร์นี้ไม่รองรับ WebGL จึงแสดงโมเดล 3D ไม่ได้ — ดูข้อมูลโภชนาการแบบตารางด้านล่างแทน',
    en: 'This device or browser does not support WebGL, so the 3D model cannot be shown — here is the nutrition as a table instead.',
  },
  ingredient: { th: 'ส่วนประกอบ', en: 'Ingredient' },
  disclaimer: {
    th: 'ค่าโภชนาการเป็นค่าประมาณเพื่อการศึกษาเท่านั้น ไม่ใช่คำแนะนำทางการแพทย์หรือโภชนบำบัด',
    en: 'Nutrition values are estimates for educational purposes only — not medical or dietary advice.',
  },
  dataFrom: { th: 'ข้อมูลจาก USDA FoodData Central', en: 'Data: USDA FoodData Central' },
  language: { th: 'ภาษา', en: 'Language' },
  showPanel: { th: 'แสดงแผงข้อมูล', en: 'Show panel' },
  hidePanel: { th: 'ซ่อนแผงข้อมูล', en: 'Hide panel' },
  tabLayers: { th: 'ชิ้นส่วน', en: 'Parts' },
  tabNutrition: { th: 'ชิ้นที่เลือก', en: 'Selected' },
  tabTotal: { th: 'รวม', en: 'Total' },
  shortcuts: {
    th: 'คีย์ลัด: E = แยก/ประกอบ, Esc = ยกเลิกการเลือก',
    en: 'Shortcuts: E = explode/assemble, Esc = clear selection',
  },
  grams: { th: 'กรัม', en: 'g' },
  kitchenScene: { th: 'ฉากครัว', en: 'Kitchen' },
  viewMenu: { th: 'เมนู 3D', en: '3D dishes' },
  viewCatalog: { th: 'หมวดโภชนาการ', en: 'Nutrient guide' },
  viewMenuShort: { th: '3D', en: '3D' },
  viewCatalogShort: { th: 'หมวด', en: 'Guide' },
  settings: { th: 'ตั้งค่า', en: 'Settings' },
  catalogTitle: { th: 'อาหารแต่ละหมวดโภชนาการ', en: 'Foods by nutrient group' },
  catalogHint: { th: 'แตะการ์ดเพื่อดูโมเดล 3D และค่าโภชนาการแบบละเอียด', en: 'Tap a card for the 3D model and full nutrition facts' },
  sortBy: { th: 'เรียงตาม', en: 'Sort by' },
  basis: { th: 'แสดงค่า', en: 'Show values' },
  per100g: { th: 'ต่อ 100 กรัม', en: 'per 100 g' },
  perServing: { th: 'ต่อ 1 ที่เสิร์ฟ', en: 'per serving' },
  servings: { th: 'จำนวนที่เสิร์ฟ', en: 'Servings' },
  notReported: { th: 'ไม่มีข้อมูล', en: 'not reported' },
  notReportedHint: { th: '– = USDA ไม่ได้ระบุค่านี้', en: '– = not reported by USDA' },
  itemsCount: { th: 'รายการ', en: 'items' },
  serving: { th: 'ที่เสิร์ฟ', en: 'serving' },
} satisfies Record<string, LocalizedText>;

export type TranslationKey = keyof typeof dict;

export function translate(lang: Lang, key: TranslationKey): string {
  return dict[key][lang];
}

/** pick the right language from a LocalizedText */
export function localize(text: LocalizedText, lang: Lang): string {
  return text[lang] ?? text.en;
}

/** number formatting that follows the language (th-TH / en-US) */
export function formatNumber(value: number, lang: Lang, maxFractionDigits = 1): string {
  return new Intl.NumberFormat(lang === 'th' ? 'th-TH' : 'en-US', {
    maximumFractionDigits: maxFractionDigits,
  }).format(value);
}
