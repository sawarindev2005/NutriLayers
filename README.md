# 🍔 NutriLayers

เว็บ 3D แบบ interactive มี 2 หน้า

1. **เมนู 3D** เลือกเมนูอาหาร → หมุนดูโมเดล 3D บนเคาน์เตอร์ในครัวแนวเชฟ → กด **แยกส่วนประกอบ** ให้ชั้นต่าง ๆ ลอยแยกออกจากกัน → คลิกแต่ละชั้นเพื่อดูค่าโภชนาการ พร้อมสรุปรวมทั้งจานเทียบกับปริมาณแนะนำต่อวัน
2. **หมวดโภชนาการ** ดูว่าอาหารชนิดไหนให้ คาร์โบไฮเดรต / โปรตีน / ไขมัน / ใยอาหาร (รวม 35 รายการ) เรียงตามสารอาหารได้ สลับดูค่าต่อ 100 กรัมหรือต่อ 1 ที่เสิร์ฟได้ และแตะการ์ดเพื่อดูโมเดล 3D ของอาหารนั้นพร้อมค่าโภชนาการแบบละเอียด

> ⚠ ค่าโภชนาการเป็นค่าประมาณเพื่อการศึกษาเท่านั้น ไม่ใช่คำแนะนำทางการแพทย์

โมเดล 3D ทุกชิ้น (รวมทั้งฉากครัว) สร้างด้วยโค้ด (procedural) จากรูปทรงพื้นฐาน เช่น cylinder, sphere, torus, box, lathe และ extrude ส่วน texture ผิวอาหาร (เปลือกขนมปัง รอยย่าง หินอ่อน ลายไม้ กระเบื้องหิน วิวนอกหน้าต่าง) ก็วาดด้วยโค้ดเช่นกัน ไอคอนทั้งหมดใช้ [Phosphor Icons](https://phosphoricons.com) ที่ติดตั้งผ่าน npm **ไม่มีไฟล์โมเดลหรือไฟล์ภาพจากอินเทอร์เน็ต**

---

## วิธีรัน

ต้องมี Node.js 20 ขึ้นไป (โปรเจกต์นี้ทดสอบกับ Node 24)

```bash
npm install      # ครั้งแรกครั้งเดียว
npm run dev      # เปิด http://localhost:5173
```

| คำสั่ง | ทำอะไร |
|---|---|
| `npm run dev` | เซิร์ฟเวอร์สำหรับพัฒนา แก้โค้ดแล้วหน้าเว็บรีเฟรชเอง |
| `npm run build` | ตรวจ TypeScript แล้ว build ลงโฟลเดอร์ `dist/` |
| `npm run preview` | เปิดดูผลจาก build |
| `npm test` | รัน unit test (Vitest) |
| `npm run test:watch` | รัน test ซ้ำอัตโนมัติทุกครั้งที่แก้ไฟล์ |

### วิธีใช้งาน

- **เมาส์:** ลากเพื่อหมุน, scroll เพื่อซูม, คลิกขวาแล้วลากเพื่อเลื่อน, คลิกชิ้นส่วนเพื่อเลือก, คลิกที่ว่างเพื่อยกเลิกการเลือก
- **นิ้ว:** ปัดเพื่อหมุน, จีบนิ้วเพื่อซูม, แตะชิ้นส่วนเพื่อเลือก
- **คีย์บอร์ด:** กด `Tab` ไปที่รายการส่วนประกอบแล้วกด `Enter` เพื่อเลือก (ได้ผลเหมือนคลิกในโมเดล 3D), กด `E` เพื่อแยก/ประกอบ, กด `Esc` เพื่อยกเลิกการเลือก
- **ปุ่ม − / +:** ปรับปริมาณของแต่ละส่วนประกอบ โมเดล 3D และค่ารวมจะเปลี่ยนตามทันที
- **แถบด้านบน (แถวเดียว)** มี 4 ส่วน
  - **โลโก้**
  - **สวิตช์ [3D | หมวดโภชนาการ]** สลับหน้า ที่อยู่ของหน้าแสดงใน URL เช่น `#catalog/protein/salmon` ปุ่ม Back ของเบราว์เซอร์จึงใช้ได้ และส่งลิงก์ให้คนอื่นเปิดตรงหน้านั้นได้
  - **ปุ่มเลือกเมนู (dropdown)** ใช้ลูกศรขึ้น/ลง, Enter และ Esc ได้
  - **ปุ่ม ⚙ ตั้งค่า** สำหรับเปิด/ปิดฉากครัว (ถ้าเครื่องช้าให้ปิด ค่าที่เลือกจะถูกจำไว้) เปลี่ยนภาษา และดูคีย์ลัด
- **ทดสอบหน้า fallback:** เปิด `http://localhost:5173/?nowebgl` จะเห็นหน้าที่แสดงตอนเครื่องไม่รองรับ WebGL

---

## โครงสร้างโปรเจกต์

```
src/
  App.tsx                    # จัด layout: desktop = แผงซ้าย/ขวา, มือถือ = bottom sheet
  components/
    scene/                   # ฉาก 3D
      FoodCanvas.tsx         #   <Canvas>, เงา, การควบคุมกล้อง
      Lights.tsx             #   ไฟ (สร้างในโค้ดทั้งหมด ไม่ใช้ไฟล์ HDR)
      CameraRig.tsx          #   ขยับกล้องเมื่อแยกชั้นหรือเลือกชิ้นส่วน
      CanvasErrorBoundary.tsx, WebGLFallback.tsx
      kitchen/               #   ฉากครัวโทนขาว-เทา: ท็อปหินอ่อน, เขียง, ผนังกระเบื้องหิน, หน้าต่างยาว, ตู้แขวน, เครื่องดูดควัน, ตู้เย็น
    catalog/                 # หน้า "หมวดโภชนาการ": CatalogView, CatalogCard, CatalogDetail, CatalogModelCanvas
    foods/
      FoodModel.tsx          #   วาดเมนูจากข้อมูล (ไม่รู้ว่าเป็นอาหารอะไร)
      LayerPart.tsx          #   1 ชั้น = animation แยก/ประกอบ + hover + click + highlight
      partRegistry.ts        #   จับคู่ชื่อ "part" ใน JSON กับ component
      parts/
        shared/              #   FoodMaterial (glow/จาง), Plate, Bowl, Sauce, ScatterInstances...
        burger/ pizza/ kaprao/ salad/
      catalog/               #   โมเดล 3D ของอาหารในหมวดโภชนาการ + catalogRegistry.ts
    ui/                      # TopBar (FoodSelect, SettingsMenu, ViewSwitch), แผงข้อมูล, กราฟ (SVG), bottom sheet
  data/foods/*.json          # ข้อมูลเมนู 1 ไฟล์ต่อ 1 เมนู
  data/catalog/*.json        # ข้อมูลหมวดโภชนาการ 1 ไฟล์ต่อ 1 หมวด
  lib/
    types.ts                 # รูปแบบข้อมูล (Food, Ingredient, Nutrients)
    calcNutrition.ts         # คำนวณโภชนาการตามน้ำหนัก (+ test)
    layout.ts                # คำนวณตำแหน่ง Y ของแต่ละชั้น (+ test)
    foodRepository.ts        # จุดเดียวที่โหลดข้อมูล (ย้ายไปใช้ API ได้)
    validateFood.ts          # ตรวจไฟล์ JSON ว่ากรอกครบถูกต้อง
    catalogRepository.ts, validateCatalog.ts   # เหมือนกันแต่ใช้กับหมวดโภชนาการ
    proceduralTextures.ts    # วาด texture ด้วย Canvas 2D (noise) → map + bumpMap
    icons.tsx                # ชื่อไอคอนใน JSON → component ของ Phosphor
    useHashRoute.ts          # sync หน้าปัจจุบันกับ URL (#catalog/...)
    dailyValues.ts, i18n.ts, macros.ts, hooks.ts, webgl.ts, random.ts
  store/useAppStore.ts       # state กลาง (zustand)
```

### แนวคิดสำคัญ

1. **ข้อมูลแยกจากโค้ด** แต่ละเมนูนิยามด้วย JSON เท่านั้น ส่วน `FoodModel` อ่านรายการส่วนประกอบจากล่างขึ้นบน แล้ววาด component ตามชื่อ `part`
2. **ตำแหน่ง Y คำนวณให้อัตโนมัติ** ทุก part วาด "นั่งอยู่บน y = 0" และสูงเท่ากับ `height` ที่ได้รับ จากนั้น `computeLayout()` นำความหนาของแต่ละชั้นมาซ้อนกัน เพิ่มชีสเป็น 2 แผ่นเมื่อไหร่ ชั้นที่อยู่ข้างบนก็ขยับขึ้นเอง
3. **unitMode** กำหนดว่าเมื่อเพิ่มปริมาณแล้ว ภาพ 3D จะเปลี่ยนแบบไหน
   - `stack` ซ้อนเพิ่มอีกชั้น เช่น ชีส, เนื้อ
   - `count` เพิ่มจำนวนชิ้นในชั้นเดิม เช่น เปปเปอโรนี, มะเขือเทศ
   - `scale` ชิ้นเดิมแต่ใหญ่ขึ้น เช่น ข้าว, ซอส
4. **Texture แบบ procedural** `proceduralTextures.ts` สร้างภาพด้วย *value noise* (สุ่มค่าบนตาราง แล้วเกลี่ยให้เรียบ จากนั้นซ้อนหลายความละเอียด) ได้ภาพ 2 แบบ คือ `map` เป็นรายละเอียดสี (ถูก*คูณ*กับสีของวัสดุ) และ `bumpMap` เป็นความสูงขาวดำที่ทำให้แสงดูขรุขระโดยไม่ต้องเพิ่มสามเหลี่ยม texture ถูก cache ไว้ จึงสร้างแค่ครั้งเดียวต่อชื่อ
5. **แสงสมจริงโดยไม่โหลดไฟล์ HDR** `<Environment>` + `<Lightformer>` ของ drei จะวางแผงไฟ (softbox, หน้าต่าง) ไว้รอบฉากล่องหน แล้ว render ครั้งเดียวเป็น environment map วัสดุทุกชิ้นจึงได้แสงสะท้อนนุ่ม ๆ ส่วนซอส ไข่แดง และจานใช้ `clearcoat` ให้ดูเงาฉ่ำ
6. **คืนหน่วยความจำ GPU (dispose)** geometry ที่เขียนเป็น JSX (`<boxGeometry/>`) React Three Fiber จะ dispose ให้อัตโนมัติ ส่วน geometry ที่สร้างเองด้วย `new THREE...` ต้องห่อด้วย `useDisposable()` เสมอ (ตอนพัฒนา พิมพ์ `__NUTRI_GL__.info.memory` ใน console ของเบราว์เซอร์เพื่อเช็คว่าจำนวน geometry ไม่เพิ่มขึ้นเรื่อย ๆ หลังสลับเมนู)

---

## ธีมสีและไอคอน

**สี** ถูกกำหนดเป็น token ใน `src/index.css` แล้ว Tailwind จะสร้าง class ให้อัตโนมัติ เช่น `bg-base` หรือ `text-ink`

| token | สี | ใช้กับ |
|---|---|---|
| `base` | `#f3f4f5` | พื้นหลังหน้าเว็บ |
| `mist` | `#e7e9ec` | พื้นเทาอ่อน (ชิป, แถบ progress, กล่องไอคอน) |
| `paper` | `#ffffff` | การ์ด / แผง |
| `line` | `#dfe2e6` | เส้นขอบ |
| `ink` | `#1f2326` | ตัวอักษรหลัก + ปุ่มหลัก (ดำถ่าน) |
| `ink-soft` | `#5b6168` | ตัวอักษรรอง (contrast ≥ 5.1:1) |
| `alert` | `#b42318` | คำเตือน (เกิน 100% DV, ข้อมูลยังไม่ยืนยัน) |
| `protein` / `carbs` / `fat` | `#d4573b` / `#e2a32c` / `#3f7fb8` | สีประจำสารอาหาร (ผ่านการตรวจตาบอดสี) |

**ไอคอน:** ไฟล์ JSON อ้างถึงไอคอนด้วยชื่อ เช่น `"icon": "Hamburger"` แล้ว `src/lib/icons.tsx` จะแปลงชื่อเป็น component ของ Phosphor ถ้าจะใช้ไอคอนใหม่ ให้ import แล้วเพิ่มชื่อลงใน `ICONS` (ดูชื่อไอคอนได้ที่ phosphoricons.com) ส่วน `npm test` จะเช็คให้ว่าทุกชื่อใน JSON มีอยู่จริง

---

## วิธีเพิ่มอาหารในหมวดโภชนาการ

1. หา FDC ID ใน [USDA FoodData Central](https://fdc.nal.usda.gov/) (SR Legacy)
2. เพิ่ม object ใน `items` ของ `src/data/catalog/<หมวด>.json` ตามรูปแบบนี้

   ```jsonc
   {
     "id": "mango",                                  // ห้ามซ้ำกับรายการอื่นทุกหมวด
     "name": { "th": "มะม่วงสุก", "en": "Mango" },
     "icon": "OrangeSlice",                          // ชื่อไอคอน (ต้องเพิ่มใน src/lib/icons.tsx ด้วย)
     "model": "Mango",                               // ชื่อโมเดลใน catalogRegistry.ts
     "serving": { "name": { "th": "1 ถ้วย", "en": "1 cup" }, "grams": 165 },
     "per100g": { "kcal": 60, "protein": 0.82, "carbs": 14.98, "fat": 0.38, "sugar": 13.66, "fiber": 1.6, "sodiumMg": 1 },
     // "notReported": ["sugar"],                    // ใส่เฉพาะเมื่อ USDA ไม่ได้ระบุค่านั้น → แสดง "–"
     "source": { "database": "USDA FoodData Central (SR Legacy)", "fdcId": 169910, "description": "...", "url": "..." },
     "verified": true
   }
   ```

3. สร้างโมเดลใน `src/components/foods/catalog/` ส่วนใหญ่ประกอบจากตัวช่วยที่มีอยู่แล้วได้ เช่น `useBlobGeometry` (ก้อนรูปทรงอิสระ), `SmallBowl`, `SmallPlate`, `ScatterInstances` จากนั้นลงทะเบียนใน `catalogRegistry.ts` (ถ้ายังไม่มีโมเดล จะแสดงกล่องสีชมพูแทน)
4. รัน `npm test` (ตรวจ JSON + ตรวจว่าอาหารในหมวดโปรตีน/ไขมันให้พลังงานจากสารอาหารนั้นมากจริง)

ถ้าต้องการเพิ่ม**หมวดใหม่** ให้สร้างไฟล์ JSON ใหม่ใน `src/data/catalog/` แล้วแท็บจะขึ้นเองอัตโนมัติ

---

## วิธีเพิ่มเมนูอาหารใหม่ (ทีละขั้น)

ตัวอย่าง: เพิ่ม "แซนด์วิช"

**1. หาค่าโภชนาการ** ใน [USDA FoodData Central](https://fdc.nal.usda.gov/) ให้เลือก dataset *SR Legacy* หรือ *Foundation* จดเลข **FDC ID** และค่าต่อ 100 g ของ Energy (kcal), Protein, Carbohydrate, Total lipid (fat), Sugars total, Fiber และ Sodium

**2. สร้างไฟล์** `src/data/foods/sandwich.json` (เว็บจะเจอไฟล์นี้เองอัตโนมัติ ไม่ต้อง import)

```jsonc
{
  "id": "sandwich",
  "order": 5,                       // ลำดับในแถบเมนู
  "icon": "Bread",                  // ชื่อไอคอนใน src/lib/icons.tsx
  "name": { "th": "แซนด์วิชแฮมชีส", "en": "Ham & cheese sandwich" },
  "description": { "th": "...", "en": "..." },
  "base": { "part": "Plate", "thickness": 0.12 },   // ไม่ใส่ก็ได้
  "explodeGap": 0.45,               // ระยะห่างเพิ่มต่อชั้นตอนแยก
  "cameraDistance": 7,
  "ingredients": [                  // เรียงจาก "ล่าง" ขึ้น "บน"
    {
      "id": "breadBottom",
      "name": { "th": "ขนมปังแผ่นล่าง", "en": "Bottom slice" },
      "part": "BreadSlice",         // ชื่อ component (ขั้นที่ 3)
      "unitName": { "th": "แผ่น", "en": "slice" },
      "unitGrams": 29,
      "defaultUnits": 1, "minUnits": 0, "maxUnits": 1,
      "unitMode": "stack",
      "thickness": 0.2,             // ความสูงในฉาก 3D (1 หน่วย ≈ 5 ซม.)
      "per100g": { "kcal": 266, "protein": 8.85, "carbs": 49.42, "fat": 3.33,
                   "sugar": 5.67, "fiber": 2.7, "sodiumMg": 490 },
      "source": {
        "database": "USDA FoodData Central (SR Legacy)",
        "fdcId": 174924,
        "description": "Bread, white, commercially prepared (includes soft bread crumbs)",
        "url": "https://fdc.nal.usda.gov/food-details/174924/nutrients"
      },
      "verified": true              // false = ใช้ค่าแทน/ยังไม่ได้ตรวจ (จะมี ⚠ ในหน้าเว็บ)
    }
  ]
}
```

**3. สร้าง component 3D** เช่น `src/components/foods/parts/sandwich/BreadSlice.tsx`

```tsx
import { FoodMaterial } from '../shared/FoodMaterial';
import type { PartProps } from '../shared/partState';

// กติกา: วาดให้ "นั่งบน y = 0" และสูงเท่ากับ height
export function BreadSlice({ height }: PartProps) {
  return (
    <mesh position-y={height / 2} castShadow receiveShadow>
      <boxGeometry args={[2, height, 2]} />
      <FoodMaterial color="#f3dcae" roughness={0.9} />
    </mesh>
  );
}
```

ต้องใช้ `<FoodMaterial>` แทน material ทั่วไป ไม่อย่างนั้นชิ้นส่วนจะไม่เรืองแสงหรือจางลงตอนถูกเลือก

**4. ลงทะเบียน** ใน `src/components/foods/partRegistry.ts` โดย import แล้วเพิ่ม `BreadSlice,` ใน `PART_COMPONENTS`

**5. ตรวจ** ด้วย `npm test` ซึ่งจะตรวจไฟล์ JSON ทุกไฟล์ (ฟิลด์ครบไหม, min ≤ default ≤ max ไหม, id ซ้ำไหม) จากนั้นเปิด `npm run dev` ดูผล ถ้าเห็น**กล่องสีชมพู** แปลว่าชื่อ `part` ใน JSON ไม่ตรงกับที่ลงทะเบียนไว้

### ย้ายไปใช้ API (Express + MySQL) ในอนาคต

แก้แค่ `src/lib/foodRepository.ts` ให้ไปเรียก `fetch('/api/foods')` ส่วนฝั่ง server ส่ง JSON รูปแบบเดียวกับไฟล์ใน `data/foods` (ดู type ใน `lib/types.ts`) ตาราง MySQL ที่เหมาะสมคือ `foods`, `ingredients` (FK → foods, มีคอลัมน์ `position` เก็บลำดับชั้น) และ `ingredient_nutrients` หรือจะเก็บค่าต่อ 100 g เป็นคอลัมน์ใน `ingredients` เลยก็ได้

---

## แหล่งที่มาของข้อมูลโภชนาการ

- **ค่าโภชนาการต่อ 100 g:** [USDA FoodData Central](https://fdc.nal.usda.gov/) dataset *SR Legacy* (เผยแพร่ 2018-04) ค่าทุกตัวในไฟล์ JSON ตรวจเทียบกับไฟล์ CSV ทางการของ USDA แล้วว่าตรงกันทุกค่า
- **น้ำหนักต่อหน่วย:** ใช้ portion ของ USDA ถ้ามี (เช่น ชีส 1 แผ่น = 21 g, ไข่ 1 ฟอง = 46 g) นอกนั้นเป็นค่าประมาณ ซึ่งระบุไว้ในช่อง `note`
- **Daily Value:** FDA, อาหาร 2,000 kcal/วัน (ไขมัน 78 g, คาร์บ 275 g, โปรตีน 50 g, ใยอาหาร 28 g, โซเดียม 2,300 mg) ส่วนน้ำตาลเทียบกับเกณฑ์ *น้ำตาลที่เติมเพิ่ม* 50 g เป็นค่าอ้างอิงคร่าว ๆ
- **พลังงานจากแต่ละ macro:** คำนวณด้วย Atwater factors (โปรตีน 4, คาร์บ 4, ไขมัน 9 kcal/g)

### ⚠️ รายการที่ควรตรวจซ้ำ (`"verified": false`)

| เมนู | ส่วนประกอบ | เหตุผล |
|---|---|---|
| Pizza | แป้งพิซซ่า | SR Legacy ไม่มี "pizza crust" แบบอบเปล่า ๆ จึงใช้ *Bread, Italian* (#174913) แทน และน้ำหนัก 60 g ต่อชิ้นเป็นค่าประมาณ |
| กะเพรา | ใบกะเพรา | USDA มีเฉพาะโหระพา/basil ฝรั่ง (#172232) ไม่มีกะเพรา (*Ocimum tenuiflorum*) |
| กะเพรา | พริกขี้หนู | ใช้ *Peppers, hot chili, red, raw* (#170106) แทน และน้ำหนัก 1 g ต่อเม็ดเป็นค่าประมาณ |

**หมวดโภชนาการ:** ไฟล์ `src/data/catalog/*.json` สร้างด้วยสคริปต์ที่คัดลอกค่าจากไฟล์ CSV ของ USDA โดยตรง (ไม่ได้พิมพ์ตัวเลขเอง) และตรวจซ้ำแล้วว่าตรงครบ 245 ค่า มีข้อควรรู้ 2 ข้อ

- **ค่าที่ USDA ไม่ได้ระบุ** (`notReported`) จะแสดงเป็น "–" แทน 0: กุ้ง (น้ำตาล, ใยอาหาร), ผักบุ้ง (น้ำตาล), ถั่วฝักยาว (น้ำตาล, ใยอาหาร)
- **ปลาหมึก:** SR Legacy มีแค่แบบดิบกับแบบชุบแป้งทอด จึงใช้ค่าแบบ*ดิบ*

**หมายเหตุอาหารไทย:** ยังไม่ได้เทียบกับตารางคุณค่าทางโภชนาการอาหารไทย (INMUCAL / กรมอนามัย) เพราะเข้าถึงข้อมูลแบบตรวจสอบได้ไม่ได้ ค่ารวมของกะเพราจึงมาจากการบวกส่วนประกอบดิบตามสูตรประมาณ (ข้าว 180 g, ไก่ 80 g, น้ำมัน 1 ช้อนโต๊ะ ฯลฯ) ไม่ใช่ค่าที่วัดจากจานจริง ไข่ดาวแบบไทยที่ทอดในน้ำมันเยอะจะอมน้ำมันมากกว่าค่า USDA ด้วย

<details>
<summary>ตารางแหล่งข้อมูลของทุกส่วนประกอบ</summary>

### 🍔 แฮมเบอร์เกอร์ชีส / Cheeseburger

| ส่วนประกอบ | 1 หน่วย | แหล่งข้อมูล (USDA FDC) | ยืนยันแล้ว |
|---|---|---|---|
| ขนมปังล่าง (Bottom bun) | 22 g | [172796](https://fdc.nal.usda.gov/food-details/172796/nutrients) Rolls, hamburger or hotdog, plain | ✅ |
| ซอสมะเขือเทศ (Ketchup) | 17 g | [168556](https://fdc.nal.usda.gov/food-details/168556/nutrients) Catsup | ✅ |
| เนื้อวัวบด (สุก) (Beef patty) | 85 g | [171797](https://fdc.nal.usda.gov/food-details/171797/nutrients) Beef, ground, 80% lean meat / 20% fat, patty, cooked, broiled | ✅ |
| ชีสเชดดาร์ (Cheddar cheese) | 21 g | [170899](https://fdc.nal.usda.gov/food-details/170899/nutrients) Cheese, cheddar, sharp, sliced | ✅ |
| แตงกวาดอง (Dill pickles) | 7 g | [168558](https://fdc.nal.usda.gov/food-details/168558/nutrients) Pickles, cucumber, dill or kosher dill | ✅ |
| มะเขือเทศ (Tomato) | 20 g | [170457](https://fdc.nal.usda.gov/food-details/170457/nutrients) Tomatoes, red, ripe, raw, year round average | ✅ |
| ผักกาดแก้ว (Iceberg lettuce) | 10 g | [169248](https://fdc.nal.usda.gov/food-details/169248/nutrients) Lettuce, iceberg (includes crisphead types), raw | ✅ |
| ขนมปังบน (Top bun) | 22 g | [172796](https://fdc.nal.usda.gov/food-details/172796/nutrients) Rolls, hamburger or hotdog, plain | ✅ |

### 🍕 พิซซ่าเปปเปอโรนี (1 ชิ้น) / Pepperoni pizza (1 slice)

| ส่วนประกอบ | 1 หน่วย | แหล่งข้อมูล (USDA FDC) | ยืนยันแล้ว |
|---|---|---|---|
| แป้งพิซซ่า (Pizza crust) | 60 g | [174913](https://fdc.nal.usda.gov/food-details/174913/nutrients) Bread, Italian | ⚠️ |
| ซอสพิซซ่า (Pizza sauce) | 16 g | [172880](https://fdc.nal.usda.gov/food-details/172880/nutrients) Sauce, pizza, canned, ready-to-serve | ✅ |
| มอสซาเรลลาชีส (Mozzarella) | 28 g | [170845](https://fdc.nal.usda.gov/food-details/170845/nutrients) Cheese, mozzarella, whole milk | ✅ |
| เปปเปอโรนี (Pepperoni) | 2 g | [174575](https://fdc.nal.usda.gov/food-details/174575/nutrients) Pepperoni, beef and pork, sliced | ✅ |
| พริกหยวกเขียว (Green bell pepper) | 5 g | [170427](https://fdc.nal.usda.gov/food-details/170427/nutrients) Peppers, sweet, green, raw | ✅ |
| มะกอกดำ (Black olives) | 4.4 g | [169094](https://fdc.nal.usda.gov/food-details/169094/nutrients) Olives, ripe, canned (small-extra large) | ✅ |

### 🍳 ข้าวกะเพราไก่สับไข่ดาว / Holy basil chicken with rice & fried egg

| ส่วนประกอบ | 1 หน่วย | แหล่งข้อมูล (USDA FDC) | ยืนยันแล้ว |
|---|---|---|---|
| ข้าวสวย (Steamed rice) | 60 g | [168878](https://fdc.nal.usda.gov/food-details/168878/nutrients) Rice, white, long-grain, regular, enriched, cooked | ✅ |
| น้ำมันพืช (Cooking oil) | 13.6 g | [171411](https://fdc.nal.usda.gov/food-details/171411/nutrients) Oil, soybean, salad or cooking | ✅ |
| น้ำปลา (Fish sauce) | 6 g | [174531](https://fdc.nal.usda.gov/food-details/174531/nutrients) Sauce, fish, ready-to-serve | ✅ |
| ซอสหอยนางรม (Oyster sauce) | 6 g | [174529](https://fdc.nal.usda.gov/food-details/174529/nutrients) Sauce, oyster, ready-to-serve | ✅ |
| ไก่สับผัด (Minced chicken) | 40 g | [171117](https://fdc.nal.usda.gov/food-details/171117/nutrients) Chicken, ground, crumbles, cooked, pan-browned | ✅ |
| ใบกะเพรา (Holy basil) | 2.5 g | [172232](https://fdc.nal.usda.gov/food-details/172232/nutrients) Basil, fresh | ⚠️ |
| พริกขี้หนู (Bird's eye chilli) | 1 g | [170106](https://fdc.nal.usda.gov/food-details/170106/nutrients) Peppers, hot chili, red, raw | ⚠️ |
| ไข่ดาว (Fried egg) | 46 g | [173423](https://fdc.nal.usda.gov/food-details/173423/nutrients) Egg, whole, cooked, fried | ✅ |

### 🥗 สลัดอกไก่ย่าง / Grilled chicken salad bowl

| ส่วนประกอบ | 1 หน่วย | แหล่งข้อมูล (USDA FDC) | ยืนยันแล้ว |
|---|---|---|---|
| ผักคอส (Romaine) | 47 g | [169247](https://fdc.nal.usda.gov/food-details/169247/nutrients) Lettuce, cos or romaine, raw | ✅ |
| แครอทขูด (Grated carrot) | 27.5 g | [170393](https://fdc.nal.usda.gov/food-details/170393/nutrients) Carrots, raw | ✅ |
| แตงกวา (Cucumber) | 52 g | [168409](https://fdc.nal.usda.gov/food-details/168409/nutrients) Cucumber, with peel, raw | ✅ |
| มะเขือเทศเชอรี่ (Cherry tomatoes) | 17 g | [170457](https://fdc.nal.usda.gov/food-details/170457/nutrients) Tomatoes, red, ripe, raw, year round average | ✅ |
| อกไก่ย่าง (Grilled chicken) | 86 g | [171477](https://fdc.nal.usda.gov/food-details/171477/nutrients) Chicken, broilers or fryers, breast, meat only, cooked, roasted | ✅ |
| อะโวคาโด (Avocado) | 50 g | [171705](https://fdc.nal.usda.gov/food-details/171705/nutrients) Avocados, raw, all commercial varieties | ✅ |
| น้ำสลัดอิตาเลียน (Italian dressing) | 14.7 g | [171019](https://fdc.nal.usda.gov/food-details/171019/nutrients) Salad dressing, italian dressing, commercial, regular | ✅ |

</details>

<details>
<summary>ตารางแหล่งข้อมูลของหมวดโภชนาการ (35 รายการ)</summary>

#### 🍚 คาร์โบไฮเดรต / Carbohydrates

| อาหาร | 1 ที่เสิร์ฟ | kcal/100 g | แหล่งข้อมูล (USDA FDC) |
|---|---|---|---|
| ข้าวสวย (Steamed white rice) | 1 ถ้วย = 158 g | 130 | [168878](https://fdc.nal.usda.gov/food-details/168878/nutrients) Rice, white, long-grain, regular, enriched, cooked |
| ข้าวกล้อง (Brown rice) | 1 ถ้วย = 202 g | 123 | [169704](https://fdc.nal.usda.gov/food-details/169704/nutrients) Rice, brown, long-grain, cooked (Includes foods for USDA's Food Distribution Program) |
| ข้าวเหนียว (Sticky (glutinous) rice) | 1 ถ้วย = 174 g | 97 | [169711](https://fdc.nal.usda.gov/food-details/169711/nutrients) Rice, white, glutinous, unenriched, cooked |
| ขนมปังโฮลวีต (Whole-wheat bread) | 1 แผ่น = 32 g | 252 | [172688](https://fdc.nal.usda.gov/food-details/172688/nutrients) Bread, whole-wheat, commercially prepared |
| เส้นก๋วยเตี๋ยว (ลวก) (Rice noodles (cooked)) | 1 ถ้วย = 176 g | 108 | [168914](https://fdc.nal.usda.gov/food-details/168914/nutrients) Rice noodles, cooked |
| พาสต้า (ต้มสุก) (Pasta (cooked)) | 1 ถ้วย = 124 g | 158 | [169737](https://fdc.nal.usda.gov/food-details/169737/nutrients) Pasta, cooked, enriched, without added salt |
| มันฝรั่งต้ม (Boiled potato) | 1 หัวกลาง = 167 g | 86 | [170440](https://fdc.nal.usda.gov/food-details/170440/nutrients) Potatoes, boiled, cooked without skin, flesh, without salt |
| มันเทศอบ (Baked sweet potato) | 1 หัวกลาง = 114 g | 90 | [168483](https://fdc.nal.usda.gov/food-details/168483/nutrients) Sweet potato, cooked, baked in skin, flesh, without salt |
| ข้าวโอ๊ตต้ม (Oatmeal (cooked with water)) | 1 ถ้วย = 234 g | 71 | [173905](https://fdc.nal.usda.gov/food-details/173905/nutrients) Cereals, oats, regular and quick, unenriched, cooked with water (includes boiling and microwaving), without salt |
| ข้าวโพดต้ม (Boiled sweet corn) | 1 ฝักกลาง = 103 g | 96 | [169999](https://fdc.nal.usda.gov/food-details/169999/nutrients) Corn, sweet, yellow, cooked, boiled, drained, without salt |

#### 🍗 โปรตีน / Protein

| อาหาร | 1 ที่เสิร์ฟ | kcal/100 g | แหล่งข้อมูล (USDA FDC) |
|---|---|---|---|
| อกไก่ (อบ) (Chicken breast (roasted)) | ½ อก = 86 g | 165 | [171477](https://fdc.nal.usda.gov/food-details/171477/nutrients) Chicken, broilers or fryers, breast, meat only, cooked, roasted |
| สะโพกไก่ (อบ ไม่มีหนัง) (Chicken thigh (roasted, skinless)) | 1 ชิ้น = 116 g | 179 | [172388](https://fdc.nal.usda.gov/food-details/172388/nutrients) Chicken, broilers or fryers, thigh, meat only, cooked, roasted |
| หมูสันใน (อบ) (Pork tenderloin (roasted)) | 3 ออนซ์ = 85 g | 143 | [168250](https://fdc.nal.usda.gov/food-details/168250/nutrients) Pork, fresh, loin, tenderloin, separable lean only, cooked, roasted |
| เนื้อวัวสันนอก (ย่าง) (Beef top sirloin (broiled)) | 3 ออนซ์ = 85 g | 178 | [174054](https://fdc.nal.usda.gov/food-details/174054/nutrients) Beef, top sirloin, steak, separable lean only, trimmed to 1/8" fat, all grades, cooked, broiled |
| แซลมอน (อบ) (Salmon, farmed (cooked)) | 3 ออนซ์ = 85 g | 206 | [175168](https://fdc.nal.usda.gov/food-details/175168/nutrients) Fish, salmon, Atlantic, farmed, cooked, dry heat |
| ปลานิล (อบ) (Tilapia (cooked)) | 1 ชิ้น = 87 g | 128 | [175177](https://fdc.nal.usda.gov/food-details/175177/nutrients) Fish, tilapia, cooked, dry heat |
| กุ้ง (สุก) (Shrimp (cooked)) | 3 ออนซ์ = 85 g | 99 | [175180](https://fdc.nal.usda.gov/food-details/175180/nutrients) Crustaceans, shrimp, cooked — ไม่มีข้อมูล: sugar, fiber |
| ไข่ต้ม (Hard-boiled egg) | 1 ฟอง = 50 g | 155 | [173424](https://fdc.nal.usda.gov/food-details/173424/nutrients) Egg, whole, cooked, hard-boiled |
| เต้าหู้แข็ง (Firm tofu) | ¼ ก้อน = 81 g | 78 | [172448](https://fdc.nal.usda.gov/food-details/172448/nutrients) Tofu, firm, prepared with calcium sulfate and magnesium chloride (nigari) |
| ปลาหมึก (ดิบ) (Squid (raw)) | 3 ออนซ์ = 85 g | 92 | [174223](https://fdc.nal.usda.gov/food-details/174223/nutrients) Mollusks, squid, mixed species, raw |

#### 🥑 ไขมัน / Fat

| อาหาร | 1 ที่เสิร์ฟ | kcal/100 g | แหล่งข้อมูล (USDA FDC) |
|---|---|---|---|
| อะโวคาโด (Avocado) | 1 ส่วน = 50 g | 160 | [171705](https://fdc.nal.usda.gov/food-details/171705/nutrients) Avocados, raw, all commercial varieties |
| น้ำมันมะกอก (Olive oil) | 1 ช้อนโต๊ะ = 13.5 g | 884 | [171413](https://fdc.nal.usda.gov/food-details/171413/nutrients) Oil, olive, salad or cooking |
| ถั่วลิสงอบ (Dry-roasted peanuts) | 1 ออนซ์ = 28 g | 587 | [173806](https://fdc.nal.usda.gov/food-details/173806/nutrients) Peanuts, all types, dry-roasted, without salt |
| อัลมอนด์ (Almonds) | 1 ออนซ์ (23 เม็ด) = 28 g | 579 | [170567](https://fdc.nal.usda.gov/food-details/170567/nutrients) Nuts, almonds |
| เนย (เค็ม) (Butter, salted) | 1 ช้อนโต๊ะ = 14.2 g | 717 | [173410](https://fdc.nal.usda.gov/food-details/173410/nutrients) Butter, salted |
| กะทิ (Coconut milk) | 1 ช้อนโต๊ะ = 15 g | 230 | [170172](https://fdc.nal.usda.gov/food-details/170172/nutrients) Nuts, coconut milk, raw (liquid expressed from grated meat and water) |
| ชีสเชดดาร์ (Cheddar cheese) | 1 แผ่น = 21 g | 410 | [170899](https://fdc.nal.usda.gov/food-details/170899/nutrients) Cheese, cheddar, sharp, sliced |

#### 🥦 ผักและใยอาหาร / Vegetables & fiber

| อาหาร | 1 ที่เสิร์ฟ | kcal/100 g | แหล่งข้อมูล (USDA FDC) |
|---|---|---|---|
| บรอกโคลี (ต้ม) (Broccoli (boiled)) | ½ ถ้วย = 78 g | 35 | [169967](https://fdc.nal.usda.gov/food-details/169967/nutrients) Broccoli, cooked, boiled, drained, without salt |
| คะน้า (สุก) (Chinese kale / gai lan (cooked)) | 1 ถ้วย = 88 g | 22 | [169392](https://fdc.nal.usda.gov/food-details/169392/nutrients) Broccoli, chinese, cooked |
| ผักบุ้ง (ต้ม) (Water spinach / morning glory (boiled)) | 1 ถ้วย = 98 g | 20 | [169302](https://fdc.nal.usda.gov/food-details/169302/nutrients) Water convolvulus, cooked, boiled, drained, without salt — ไม่มีข้อมูล: sugar |
| แครอท (Carrot (raw)) | 1 หัวกลาง = 61 g | 41 | [170393](https://fdc.nal.usda.gov/food-details/170393/nutrients) Carrots, raw |
| ถั่วฝักยาว (ต้ม) (Yardlong beans (boiled)) | 1 ถ้วย = 104 g | 47 | [169223](https://fdc.nal.usda.gov/food-details/169223/nutrients) Yardlong bean, cooked, boiled, drained, without salt — ไม่มีข้อมูล: sugar, fiber |
| กะหล่ำปลี (Cabbage (raw)) | 1 ถ้วย (ซอย) = 70 g | 25 | [169975](https://fdc.nal.usda.gov/food-details/169975/nutrients) Cabbage, raw |
| ฟักทอง (ต้ม) (Pumpkin (boiled)) | 1 ถ้วย = 245 g | 20 | [168449](https://fdc.nal.usda.gov/food-details/168449/nutrients) Pumpkin, cooked, boiled, drained, without salt |
| ผักโขม (ต้ม) (Spinach (boiled)) | 1 ถ้วย = 180 g | 23 | [168463](https://fdc.nal.usda.gov/food-details/168463/nutrients) Spinach, cooked, boiled, drained, without salt |

</details>

---

## Tech stack

React 19 + Vite + TypeScript · three.js ผ่าน @react-three/fiber และ @react-three/drei · @react-spring/three (animation แยก/ประกอบ) · zustand · Tailwind CSS v4 · Phosphor Icons · Vitest · ฟอนต์ IBM Plex Sans Thai (ติดตั้งผ่าน npm จึงทำงานแบบ offline ได้)

**Accessibility:** ใช้งานด้วยคีย์บอร์ดได้ครบ, มี focus ring ชัดเจน, ปุ่มกดใหญ่อย่างน้อย 44px, รองรับ `prefers-reduced-motion` (ปิด animation ทั้งหมด), ประกาศชิ้นที่เลือกให้ screen reader, ตั้ง `<html lang>` ตามภาษา, กราฟมีป้ายตัวเลขและไอคอนกำกับ (ไม่สื่อด้วยสีอย่างเดียว) และสีของ macro ผ่านการตรวจสำหรับผู้ที่มีภาวะตาบอดสี
