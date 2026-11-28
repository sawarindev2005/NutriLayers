# 🍔 NutriLayers

เว็บ 3D แบบ interactive: เลือกเมนูอาหาร → หมุนดูโมเดล 3D → กด **แยกส่วนประกอบ** ให้ชั้นต่าง ๆ ลอยแยกออกจากกัน → คลิกแต่ละชั้นเพื่อดูค่าโภชนาการ พร้อมสรุปรวมทั้งจานเทียบกับปริมาณแนะนำต่อวัน

> ⚠ ค่าโภชนาการเป็นค่าประมาณเพื่อการศึกษาเท่านั้น ไม่ใช่คำแนะนำทางการแพทย์

โมเดล 3D ทุกชิ้นสร้างด้วยโค้ด (procedural) จากรูปทรงพื้นฐาน เช่น cylinder, sphere, torus, box และ lathe **ไม่มีไฟล์โมเดลหรือไฟล์ภาพจากอินเทอร์เน็ต**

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
    foods/
      FoodModel.tsx          #   วาดเมนูจากข้อมูล (ไม่รู้ว่าเป็นอาหารอะไร)
      LayerPart.tsx          #   1 ชั้น = animation แยก/ประกอบ + hover + click + highlight
      partRegistry.ts        #   จับคู่ชื่อ "part" ใน JSON กับ component
      parts/
        shared/              #   FoodMaterial (glow/จาง), Plate, Bowl, Sauce, ScatterInstances...
        burger/ pizza/ kaprao/ salad/
    ui/                      # แผงข้อมูล, ปุ่ม, กราฟ (SVG), สลับภาษา, bottom sheet
  data/foods/*.json          # ข้อมูลเมนู 1 ไฟล์ต่อ 1 เมนู
  lib/
    types.ts                 # รูปแบบข้อมูล (Food, Ingredient, Nutrients)
    calcNutrition.ts         # คำนวณโภชนาการตามน้ำหนัก (+ test)
    layout.ts                # คำนวณตำแหน่ง Y ของแต่ละชั้น (+ test)
    foodRepository.ts        # จุดเดียวที่โหลดข้อมูล (ย้ายไปใช้ API ได้)
    validateFood.ts          # ตรวจไฟล์ JSON ว่ากรอกครบถูกต้อง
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
4. **คืนหน่วยความจำ GPU (dispose)** geometry ที่เขียนเป็น JSX (`<boxGeometry/>`) React Three Fiber จะ dispose ให้อัตโนมัติ ส่วน geometry ที่สร้างเองด้วย `new THREE...` ต้องห่อด้วย `useDisposable()` เสมอ (ตอนพัฒนา พิมพ์ `__NUTRI_GL__.info.memory` ใน console ของเบราว์เซอร์เพื่อเช็คว่าจำนวน geometry ไม่เพิ่มขึ้นเรื่อย ๆ หลังสลับเมนู)

---

## วิธีเพิ่มเมนูอาหารใหม่ (ทีละขั้น)

ตัวอย่าง: เพิ่ม "แซนด์วิช"

**1. หาค่าโภชนาการ** ใน [USDA FoodData Central](https://fdc.nal.usda.gov/) ให้เลือก dataset *SR Legacy* หรือ *Foundation* จดเลข **FDC ID** และค่าต่อ 100 g ของ Energy (kcal), Protein, Carbohydrate, Total lipid (fat), Sugars total, Fiber และ Sodium

**2. สร้างไฟล์** `src/data/foods/sandwich.json` (เว็บจะเจอไฟล์นี้เองอัตโนมัติ ไม่ต้อง import)

```jsonc
{
  "id": "sandwich",
  "order": 5,                       // ลำดับในแถบเมนู
  "emoji": "🥪",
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

---

## Tech stack

React 19 + Vite + TypeScript · three.js ผ่าน @react-three/fiber และ @react-three/drei · @react-spring/three (animation แยก/ประกอบ) · zustand · Tailwind CSS v4 · Vitest · ฟอนต์ IBM Plex Sans Thai (ติดตั้งผ่าน npm จึงทำงานแบบ offline ได้)

**Accessibility:** ใช้งานด้วยคีย์บอร์ดได้ครบ, มี focus ring ชัดเจน, ปุ่มกดใหญ่อย่างน้อย 44px, รองรับ `prefers-reduced-motion` (ปิด animation ทั้งหมด), ประกาศชิ้นที่เลือกให้ screen reader, ตั้ง `<html lang>` ตามภาษา, กราฟมีป้ายตัวเลขและไอคอนกำกับ (ไม่สื่อด้วยสีอย่างเดียว) และสีของ macro ผ่านการตรวจสำหรับผู้ที่มีภาวะตาบอดสี
