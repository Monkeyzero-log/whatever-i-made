// 每一餐一筆。熱量和營養素由 Github君 算好再寫進來，網站只負責加總。
//
// {
//   date: "2026-12-05",
//   meal: "午餐",           // 早餐／午餐／晚餐／點心，自由寫
//   status: "plan",         // plan 已規劃（還沒吃），ate 已確認實吃
//   items: [
//     { name: "白飯", g: 150, kcal: 195, p: 4, f: 0.4, c: 43, salt: 0, sugar: 0, fiber: 0.6 },
//     { name: "烤鱒魚", g: 120, kcal: 230, p: 30, f: 12, c: 0, salt: 0.8, sugar: 0 },
//   ],
//   note: "",               // 可以不寫
// },
//
// p 蛋白質、f 脂肪、c 碳水（克），可以不寫。
// salt 鹽、sugar 添加糖（不算天然糖，也不算 D-阿洛酮糖等代糖）、fiber 纖維（克）。
// 確定沒有就寫 0；查不到就不寫那一項，不要當 0。
// 規劃好的餐吃完後，直接改那一筆：status 改成 "ate"，份量照實際調整。不要另外新增一筆。
// 順序不用理，頁面會按日期排。
window.MEALS = [
  {
    date: "2026-12-04",
    meal: "午餐",
    status: "ate",
    items: [
      { name: "清蒸雞扒（含皮）", g: 256.4, kcal: 595, p: 59.6, f: 37.8, c: 0 },
      { name: "榴槤番薯", g: 200, kcal: 180, p: 4.0, f: 0.3, c: 41.4 },
    ],
  },
  {
    date: "2026-12-04",
    meal: "晚餐",
    status: "ate",
    items: [
      { name: "白飯（攙少許糙米，目測）", g: 160, kcal: 208, p: 4.3, f: 0.4, c: 45.1 },
      { name: "椒鹽雞翼（約4隻，目測）", g: 100, kcal: 321, p: 26.1, f: 22.2, c: 2.4 },
      { name: "咖哩雞翼（約3隻，目測）", g: 70, kcal: 174, p: 15.9, f: 11.8, c: 0 },
      { name: "咖哩薯仔連汁（目測）", g: 110, kcal: 175, p: 1.9, f: 10.1, c: 20.1 },
      { name: "煎魚餅（約3塊，目測）", g: 180, kcal: 382, p: 24.5, f: 22.8, c: 18.7 },
      { name: "炒通心菜（約一拳頭，連油）", g: 126, kcal: 77, p: 2.5, f: 6.3, c: 4.4 },
      { name: "水煮青菜（約一拳頭）", g: 120, kcal: 14, p: 1.9, f: 0.2, c: 2.1 },
    ],
    note: "家人聚餐未能秤重，份量往多估算；蒸魚沒有吃。",
  },
  {
    date: "2026-12-05",
    meal: "午餐",
    status: "ate",
    items: [
      { name: "清蒸雞扒（含皮，約）", g: 300, kcal: 696, p: 69.8, f: 44.2, c: 0 },
      { name: "蕃薯（蒸）", g: 200, kcal: 152, p: 2.7, f: 0.3, c: 35.4 },
      { name: "蘿蔔（煮）", g: 70, kcal: 12, p: 0.5, f: 0.2, c: 2.4 },
      { name: "瘦肉湯（只飲湯）", g: 95, kcal: 8, p: 0.9, f: 0.4, c: 0 },
    ],
  },
  {
    date: "2026-12-05",
    meal: "晚餐",
    status: "ate",
    items: [
      { name: "牛腩（炆，連汁）", g: 107.4, kcal: 313, p: 28.8, f: 21.0, c: 0 },
      { name: "菜心（約）", g: 196.4, kcal: 61, p: 6.3, f: 1.8, c: 7.9 },
      { name: "咖哩雞翼（三隻中翼，去骨連汁估算）", g: 88.9, kcal: 221, p: 20.3, f: 15.0, c: 0 },
      { name: "米粉（熟，估算）", g: 200, kcal: 216, p: 3.6, f: 0.4, c: 48.0 },
      { name: "小辣蒜油（約一湯匙）", g: 11, kcal: 99, p: 0, f: 11.0, c: 0 },
      { name: "白蘿蔔（煮）", g: 77, kcal: 13, p: 0.5, f: 0.2, c: 2.6 },
      { name: "豬骨蘿蔔湯（只飲湯）", g: 140, kcal: 11, p: 1.3, f: 0.6, c: 0 },
    ],
    note: "米粉湯沒喝。",
  },
  {
    date: "2026-12-06",
    meal: "午餐",
    status: "ate",
    items: [
      { name: "清蒸雞胸肉（去皮，生重）", g: 262.3, kcal: 307, p: 61.1, f: 5.0, c: 1.6, salt: 2.7, sugar: 0 },
      { name: "蕃薯（蒸，剩餘）", g: 82.7, kcal: 63, p: 1.1, f: 0.1, c: 14.7, salt: 0.1, sugar: 0, fiber: 2.1 },
      { name: "菜心苗", g: 150, kcal: 47, p: 4.8, f: 1.4, c: 6.0, salt: 0.1, sugar: 0, fiber: 3.5 },
      { name: "金針菇（約）", g: 75, kcal: 28, p: 2.0, f: 0.2, c: 5.4, salt: 0, sugar: 0, fiber: 1.7 },
    ],
  },
  {
    date: "2026-12-06",
    meal: "晚餐",
    status: "ate",
    items: [
      { name: "牛腩（炆，連汁）", g: 107.4, kcal: 313, p: 28.8, f: 21.0, c: 0, salt: 0.2, sugar: 0, fiber: 0 },
      { name: "菜心（熟，約）", g: 210, kcal: 65, p: 6.7, f: 1.9, c: 8.4, salt: 0.1, sugar: 0, fiber: 4.8 },
      { name: "煎蛋（3隻）", g: 138, kcal: 270, p: 18.8, f: 20.5, c: 1.1, salt: 0.7, sugar: 0, fiber: 0 },
      { name: "米粉（熟，估算）", g: 350, kcal: 378, p: 6.3, f: 0.7, c: 84.0, salt: 0.2, sugar: 0, fiber: 3.5 },
      { name: "辣油（約一茶匙）", g: 5, kcal: 45, p: 0, f: 5.0, c: 0, salt: 0, sugar: 0 },
      { name: "腩汁（約一湯匙）", g: 15, kcal: 37, p: 0.9, f: 3.0, c: 1.8, salt: 1.5, sugar: 0 },
    ],
    note: "米粉湯沒喝。牛腩的鹽可能偏低。",
  },
  {
    date: "2026-12-07",
    meal: "午餐",
    status: "ate",
    items: [
      { name: "清蒸雞扒（含皮，已醃，生重）", g: 306.5, kcal: 436, p: 68.1, f: 16.0, c: 1.7, salt: 2.5, sugar: 0 },
      { name: "金針菇", g: 122.5, kcal: 45, p: 3.2, f: 0.4, c: 8.8, salt: 0, sugar: 0, fiber: 2.8 },
      { name: "蕃薯（蒸）", g: 100, kcal: 76, p: 1.3, f: 0.1, c: 17.8, salt: 0.1, sugar: 0, fiber: 2.5 },
    ],
    note: "實吃與計劃相同。",
  },
  {
    date: "2026-12-07",
    meal: "點心",
    status: "ate",
    items: [
      { name: "蘋果（含皮，已扣芯）", g: 165, kcal: 86, p: 0.4, f: 0.3, c: 22.7, salt: 0, sugar: 0, fiber: 4.0 },
      { name: "自制全脂酸奶（無糖）", g: 100, kcal: 72, p: 3.8, f: 4.0, c: 5.3, salt: 0.1, sugar: 0 },
      { name: "芒果（切塊，約）", g: 40, kcal: 20, p: 0.2, f: 0.1, c: 5.2, salt: 0, sugar: 0, fiber: 0.5 },
    ],
  },
  {
    date: "2026-12-07",
    meal: "晚餐",
    status: "ate",
    items: [
      { name: "清蒸雞扒（含皮，已醃，生重）", g: 228.4, kcal: 325, p: 50.7, f: 11.9, c: 1.2, salt: 1.8, sugar: 0 },
      { name: "冬瓜（含皮生重）", g: 330, kcal: 36, p: 1.3, f: 0.3, c: 7.9, salt: 0, sugar: 0, fiber: 3.6 },
      { name: "白蘿蔔（去皮生重）", g: 250, kcal: 40, p: 1.8, f: 0.3, c: 8.3, salt: 0.2, sugar: 0, fiber: 2.8 },
      { name: "金針菇", g: 200, kcal: 74, p: 5.2, f: 0.6, c: 14.4, salt: 0, sugar: 0, fiber: 4.6 },
      { name: "蕃薯（蒸）", g: 100, kcal: 76, p: 1.3, f: 0.1, c: 17.8, salt: 0.1, sugar: 0, fiber: 2.5 },
      { name: "家樂減油涼拌汁（椒麻）", g: 5.5, kcal: 6, p: 0.2, f: 0.3, c: 0.7, salt: 0.6, sugar: 0.7, fiber: 0 },
      { name: "海天鮮香濃縮雞汁", g: 2.7, kcal: 3, p: 0.2, f: 0.1, c: 0.5, salt: 0.5, sugar: 0 },
    ],
    note: "冬瓜連皮一起吃。",
  },
  {
    date: "2026-12-07",
    meal: "點心（紫菜）",
    status: "ate",
    items: [
      { name: "壽司烤紫菜 3 片（6.6 g）", g: 6.6, kcal: 26, p: 3.3, f: 0, c: 3.3, salt: 0.08, sugar: 0 },
    ],
  },
  {
    date: "2026-12-08",
    meal: "午餐",
    status: "ate",
    items: [
      { name: "清蒸雞扒（去皮，已醃，生重）", g: 237, kcal: 277, p: 55.2, f: 4.5, c: 1.4, salt: 1.5, sugar: 0 },
      { name: "蕃薯（蒸）", g: 110, kcal: 84, p: 1.4, f: 0.1, c: 19.6, salt: 0.1, sugar: 0, fiber: 2.8 },
      { name: "冬瓜（含皮生重）", g: 208, kcal: 23, p: 0.8, f: 0.2, c: 5.0, salt: 0, sugar: 0, fiber: 2.3 },
      { name: "芒果酸奶冰（約半盒，暫估）", g: 70, kcal: 46, p: 2.0, f: 2.1, c: 5.3, salt: 0.05, sugar: 0, fiber: 0.3 },
      { name: "芒果酸奶冰（1 盒，暫估）", g: 140, kcal: 92, p: 4.0, f: 4.1, c: 10.5, salt: 0.1, sugar: 0, fiber: 0.5 },
    ],
    note: "第一盒酸奶冰偏酸，約吃一半扔掉。",
  },
  {
    date: "2026-12-08",
    meal: "晚餐",
    status: "ate",
    items: [
      { name: "清蒸雞扒（去皮，已醃，生重）", g: 314, kcal: 368, p: 73.1, f: 6.0, c: 1.9, salt: 2.0, sugar: 0 },
      { name: "烤薯餅片（連皮生重）", g: 296.3, kcal: 204, p: 5.0, f: 0.3, c: 46.5, salt: 0.12, sugar: 0, fiber: 7.1 },
      { name: "橄欖油（烤薯用）", g: 5.7, kcal: 51, p: 0, f: 5.7, c: 0, salt: 0, sugar: 0 },
      { name: "玉米粉（薯餅）", g: 10, kcal: 37, p: 0, f: 0, c: 8.8, salt: 0, sugar: 0, fiber: 0 },
      { name: "冬瓜（含皮生重）", g: 200, kcal: 22, p: 0.8, f: 0.2, c: 4.8, salt: 0, sugar: 0, fiber: 2.2 },
      { name: "白蘿蔔（去皮生重）", g: 150, kcal: 24, p: 1.1, f: 0.2, c: 5.0, salt: 0.1, sugar: 0, fiber: 1.7 },
      { name: "丸友だし小鍋つゆ（濃縮）", g: 10, kcal: 6, p: 0.3, f: 0, c: 1.1, salt: 0.6, sugar: 0 },
    ],
    note: "娃娃菜忘記煮，沒吃。",
  },
  {
    date: "2026-12-08",
    meal: "點心",
    status: "ate",
    items: [
      { name: "奇異果（去皮可食）", g: 120.2, kcal: 73, p: 1.4, f: 0.6, c: 17.6, salt: 0, sugar: 0, fiber: 3.6 },
      { name: "自制全脂酸奶（無糖）", g: 160, kcal: 115, p: 6.1, f: 6.4, c: 8.5, salt: 0.16, sugar: 0 },
    ],
  },
  {
    date: "2026-12-08",
    meal: "點心（紫菜）",
    status: "ate",
    items: [
      { name: "壽司烤紫菜（4 片）", g: 8.8, kcal: 35, p: 4.4, f: 0, c: 4.4, salt: 0.11, sugar: 0 },
    ],
  },
  {
    date: "2026-12-08",
    meal: "點心（芒果）",
    status: "ate",
    items: [
      { name: "芒果（去皮去核）", g: 36, kcal: 18, p: 0.2, f: 0.1, c: 4.7, salt: 0, sugar: 0, fiber: 0.4 },
    ],
  },
  {
    date: "2026-12-09",
    meal: "午餐",
    status: "ate",
    items: [
      { name: "娃娃菜（生重）", g: 220, kcal: 29 },
      { name: "白蘿蔔（生重）", g: 292.7, kcal: 47, p: 2.1, f: 0.4, c: 9.8, salt: 0.2, sugar: 0, fiber: 3.3 },
      { name: "清蒸雞腿排（去皮，已醃，生重）", g: 198.8, kcal: 328, p: 39.4, f: 17.7, c: 0, salt: 0.9 },
      { name: "白芭樂", g: 178.6, kcal: 71, p: 1.3, f: 0.2, c: 18.2, sugar: 0, fiber: 6.3 },
      { name: "日清譚仔三哥麻辣湯味杯麵（不喝湯，少量辣油）", g: 71, kcal: 309, p: 7.3, f: 11.7, c: 43.7, salt: 3.7, sugar: 0 },
    ],
    note: "實吃。杯麵不喝湯，309 kcal 和鹽 3.7 g 是整杯上限。",
  },
  {
    date: "2026-12-09",
    meal: "晚餐",
    status: "ate",
    items: [
      { name: "油", g: 1.6, kcal: 14, p: 0, f: 1.6, c: 0, salt: 0, sugar: 0 },
      { name: "雞腿排（去皮，已醃，實吃生重）", g: 94.8, kcal: 156, p: 18.8, f: 8.4, c: 0, salt: 0.4, sugar: 0 },
      { name: "馬鈴薯塊（連皮，實吃生重）", g: 119.6, kcal: 83, p: 2.0, f: 0.1, c: 18.8, salt: 0.1, sugar: 0, fiber: 2.9 },
      { name: "白芭樂", g: 164, kcal: 66, p: 1.1, f: 0.2, c: 16.7, sugar: 0, fiber: 5.7 },
    ],
    note: "實吃。烤剩的雞扒和薯仔已扣掉，按實吃生重。",
  },
  {
    date: "2026-12-09",
    meal: "點心",
    status: "ate",
    items: [
      { name: "白芭樂", g: 145.7, kcal: 58, p: 1.0, f: 0.1, c: 14.9, sugar: 0, fiber: 5.1 },
    ],
  },
  {
    date: "2026-12-10",
    meal: "午餐",
    status: "ate",
    items: [
      { name: "秋刀魚（大條，去頭去內臟，生重，塩こんぶ醃）", g: 106.7, kcal: 296, p: 20.1, f: 23.3, c: 4.4 },
      { name: "塩こんぶ（醃魚）", g: 2.5, kcal: 5, p: 0.7, f: 0.1, c: 0.7, salt: 0.6, sugar: 0, fiber: 0.2 },
      { name: "金針菇", g: 200, kcal: 74, p: 5.2, f: 0.6, c: 14.4, salt: 0, sugar: 0, fiber: 4.6 },
      { name: "桂格即食燕麥片經典原味（吃了一半）", g: 17.5, kcal: 66, p: 2.0, f: 1.7, c: 9.8, salt: 0, sugar: 0, fiber: 2.1 },
      { name: "白芭樂", g: 168, kcal: 67, p: 1.2, f: 0.2, c: 17.1, sugar: 0, fiber: 5.9 },
    ],
    note: "實吃。燕麥只吃一半。冬瓜沒吃，留到晚餐。",
  },
  {
    date: "2026-12-10",
    meal: "晚餐",
    status: "ate",
    items: [
      { name: "雞胸肉（已醃，生重）", g: 181.6, kcal: 216, p: 42.3, f: 3.8, c: 0, salt: 0.55, sugar: 0 },
      { name: "冬瓜（含皮生重，午餐煮了沒吃）", g: 270, kcal: 29, p: 1.1, f: 0.2, c: 6.5, salt: 0, sugar: 0, fiber: 2.9 },
      { name: "金針菇", g: 200, kcal: 74, p: 5.2, f: 0.6, c: 14.4, salt: 0, sugar: 0, fiber: 4.6 },
      { name: "滑豆腐（一盒）", g: 228, kcal: 116, p: 7.8, f: 7.8, c: 3.4, salt: 0.2, sugar: 0 },
      { name: "香菜（生重）", g: 47.8, kcal: 12, p: 1.1, f: 0.1, c: 2.2, salt: 0.02, sugar: 0, fiber: 1.5 },
      { name: "丸友だし小鍋つゆ（濃縮，湯水已倒掉）", g: 4.4, kcal: 3, p: 0.1, f: 0, c: 0.5, salt: 0, sugar: 0 },
      { name: "福字蔥油味拌麵（一人份）", g: 88.5, kcal: 336, p: 10.5, f: 8.9, c: 53.5, salt: 1.9 },
      { name: "家樂減油涼拌汁（椒麻）", g: 5.5, kcal: 6, p: 0.2, f: 0.3, c: 0.7, salt: 0.6, sugar: 0.7, fiber: 0 },
      { name: "海天鮮香濃縮雞汁", g: 2.7, kcal: 3, p: 0.2, f: 0.1, c: 0.5, salt: 0.5, sugar: 0 },
    ],
    note: "實吃。香菜 47.8 g 生重。湯裡加丸友濃縮汁 4.4 g，湯水倒掉，鹽不計。雞胸沒加木瓜粉，醃料鹽改 0.55 g。",
  },
  {
    date: "2026-12-10",
    meal: "點心",
    status: "ate",
    items: [
      { name: "芒果酸奶冰（1 盒）", kcal: 90, p: 4.0, f: 4.1, c: 10.1, sugar: 0 },
      { name: "白芭樂", g: 100, kcal: 40, p: 0.7, f: 0.1, c: 10.2, sugar: 0, fiber: 3.5 },
      { name: "白芭樂", g: 160, kcal: 64, p: 1.1, f: 0.2, c: 16.3, sugar: 0, fiber: 5.6 },
      { name: "壽司烤紫菜（2 片）", g: 4.4, kcal: 17, p: 2.2, f: 0, c: 2.2, salt: 0.05, sugar: 0 },
      { name: "芒果（熟，估計）", g: 150, kcal: 75, p: 0.8, f: 0.4, c: 19.6, salt: 0, sugar: 0, fiber: 1.7 },
    ],
    note: "實吃。酸奶冰 1 盒。芭樂 100 g 加 160 g。紫菜 2 片。晚上另吃芒果 150 g（估計）。",
  },
  {
    date: "2026-12-10",
    meal: "點心",
    status: "plan",
    items: [
      { name: "白芭樂", g: 22, kcal: 9, p: 0.1, f: 0, c: 2.3, sugar: 0, fiber: 0.8 },
    ],
    note: "計劃。規劃的酸奶冰拿掉。芭樂剩 22 g。",
  },
  {
    date: "2026-12-11",
    meal: "午餐",
    status: "ate",
    items: [
      { name: "秋刀魚（小條，去頭去內臟，生重，椒鹽粉醃）", g: 96.3, kcal: 267, p: 18.1, f: 21.0, c: 3.9 },
      { name: "俊美滋椒鹽粉（醃魚）", g: 1.1, kcal: 1, p: 0, f: 0, c: 0.2, salt: 0.55 },
      { name: "娃娃菜（生重）", g: 170, kcal: 22, p: 5.3 },
      { name: "福字蔥油味拌麵（一人份）", g: 88.5, kcal: 336, p: 10.5, f: 8.9, c: 53.5, salt: 1.9 },
      { name: "桂格即食燕麥片經典原味（半包）", g: 17.5, kcal: 66, p: 2.0, f: 1.7, c: 9.8, salt: 0, sugar: 0, fiber: 2.1 },
      { name: "轻畅无米粥 玉米雞肉味（半包）", g: 17.5, kcal: 62, p: 1.6, f: 1.7, c: 8.5, salt: 0.21, fiber: 3.1 },
    ],
    note: "實吃。娃娃菜生重 170 g，其餘按計劃。",
  },
  {
    date: "2026-12-11",
    meal: "晚餐",
    status: "ate",
    items: [
      { name: "炸雲吞（9 隻，估計）", g: 180, kcal: 756, p: 17.5, f: 52.2, c: 55.8, salt: 2.0 },
      { name: "韭菜餃（6 隻，估計）", g: 150, kcal: 344, p: 12.6, f: 17.1, c: 34.7, salt: 1.6, fiber: 2.7 },
      { name: "河粉（熟，估計）", g: 400, kcal: 432, p: 7.2, f: 0.8, c: 96.0 },
      { name: "菜心（估計）", g: 100, kcal: 31, p: 3.2, f: 0.9, c: 4.0 },
    ],
    note: "實吃。爸爸煮，按估計中間值：炸雲吞每隻 20 g、韭菜餃每隻 25 g、河粉 400 g。酸甜醬和湯沒計。",
  },
  {
    date: "2026-12-11",
    meal: "點心",
    status: "ate",
    items: [
      { name: "Rise Bar 乳清蛋白質粉（巧克力杏仁味）", g: 36, kcal: 150, p: 25, f: 3.5, c: 4, salt: 0.65, fiber: 1 },
      { name: "德運全脂奶粉", g: 15, kcal: 78, p: 3.8, f: 4.3, c: 6.0, salt: 0.13 },
      { name: "嘉吉碱化可可粉", g: 5, kcal: 15, p: 1.1, f: 0.5, c: 0.5, salt: 0, fiber: 1.6 },
    ],
    note: "實吃。蛋白質粉一份 36 g，加全脂奶粉 15 g、可可粉 5 g。",
  },
  {
    date: "2026-12-12",
    meal: "午餐",
    status: "ate",
    items: [
      { name: "秋刀魚（大條，去頭去內臟，生重估，烤）", g: 106.7, kcal: 296, p: 20.1, f: 23.3, c: 4.4, salt: 0.1, sugar: 0 },
      { name: "塩こんぶ（表面）", g: 2.3, kcal: 5, p: 0.6, f: 0.1, c: 0.6, salt: 0.5, sugar: 0, fiber: 0.2 },
      { name: "俊美滋椒鹽粉（表面）", g: 1, kcal: 1, p: 0, f: 0, c: 0.2, salt: 0.5 },
      { name: "蕃薯（烤，熟重）", g: 117.8, kcal: 106, p: 2.4, f: 0.2, c: 24.4, salt: 0, sugar: 0 },
      { name: "西洋菜豬骨湯（只飲湯）", g: 100, kcal: 8, p: 0.9, f: 0.4, c: 0, sugar: 0 },
    ],
    note: "實吃。魚按上次大條生重 106.7 g 估，熟重 83.2 g。蕃薯吃 117.8 g，剩 182.2 g 留明天中午。湯只飲湯，有加鹽但份量未報。",
  },
  {
    date: "2026-12-12",
    meal: "晚餐",
    status: "ate",
    items: [
      { name: "臘味糯米飯（第一碗，有臘肉臘腸）", g: 196.2, kcal: 451, p: 11.6, f: 12.0, c: 74.6, salt: 1.9 },
      { name: "臘味糯米飯（第二碗，有臘肉臘腸）", g: 170.5, kcal: 392, p: 10.1, f: 10.4, c: 64.8, salt: 1.7 },
      { name: "油菜（至少）", g: 100, kcal: 31, p: 3.2, f: 0.9, c: 4.0 },
      { name: "湯（只飲湯，估）", g: 180, kcal: 14, p: 1.6, f: 0.7, c: 0 },
    ],
    note: "實吃。碗重已扣，兩碗糯米飯 196.2 g 和 170.5 g。油菜沒量，按至少 100 g。香菜有加，克數未報。鴨沒吃。湯估計 160–200 ml，按 180 ml。湯和油菜的鹽未報。",
  },
  {
    date: "2026-12-13",
    meal: "午餐",
    status: "ate",
    items: [
      { name: "雞胸肉（比較大那塊，生重）", g: 262.1, kcal: 312, p: 61.1, f: 5.5, c: 0, salt: 1.3 },
      { name: "西蘭花", g: 185, kcal: 70, p: 6.3, f: 0.7, c: 12.0, fiber: 5.2 },
      { name: "蕃薯（生重）", g: 62.3, kcal: 75, p: 0.8, f: 0.1, c: 17.3, salt: 0 },
      { name: "芒果（連皮連核 80 g，已扣皮核）", g: 59.4, kcal: 30, p: 0.4, f: 0.1, c: 7.7, salt: 0, sugar: 0, fiber: 0.7 },
      { name: "白芭樂（連核吃）", g: 150, kcal: 60, p: 1.1, f: 0.2, c: 15.3, sugar: 0, fiber: 5.3 },
    ],
    note: "午餐。雞胸生重 262.1 g，醃鹽按重量分約 1.3 g，忘了加鬆肉粉。芒果連皮連核 80 g，扣皮核後約 59.4 g。芭樂 150 g 連核吃。",
  },
  {
    date: "2026-12-13",
    meal: "晚餐",
    status: "ate",
    items: [
      { name: "蕃茄炆牛尾（不含骨，至少）", g: 250, kcal: 1100, p: 29.0, f: 117.8 },
      { name: "紅蘿蔔（一塊，估）", g: 50, kcal: 19, p: 0.5, f: 0.1, c: 4.3, fiber: 1.4 },
      { name: "白飯", g: 140, kcal: 182, p: 3.8, f: 0.4, c: 39.4, salt: 0 },
      { name: "菜心（估計）", g: 120, kcal: 37, p: 3.8, f: 1.1, c: 4.8 },
      { name: "湯（只飲湯，估）", g: 180, kcal: 14, p: 1.6, f: 0.7, c: 0 },
    ],
    note: "實吃。爸爸做。薯仔炆肉沒吃。牛尾不含骨至少 250 g，紅蘿蔔一塊按約 50 g，湯同昨日只飲湯按 180 ml。鹽未報。",
  },
  {
    date: "2026-12-14",
    meal: "午餐",
    status: "ate",
    items: [
      { name: "豉油雞（熟，連皮，估）", g: 125, kcal: 294, p: 29.1, f: 18.4, c: 0 },
      { name: "燒肉（肥瘦參半，估）", g: 55, kcal: 193 },
      { name: "娃娃菜（少量，加蔥薑蒜）", kcal: 12 },
      { name: "白飯", g: 250, kcal: 325, p: 6.7, f: 0.7, c: 70.4, salt: 0 },
    ],
    note: "實吃。買的斬件飯。豉油雞估 100–150 g、燒肉估 50–60 g，按中間值記。白飯估約 250 g。鹽未報。",
  },
  {
    date: "2026-12-14",
    meal: "晚餐",
    status: "ate",
    items: [
      { name: "通心粉（熟，估）", g: 350, kcal: 553, p: 20.3, f: 3.3, c: 108.2, fiber: 6.3 },
      { name: "昨日蕃茄炆牛尾汁（估）", g: 100, kcal: 120 },
      { name: "蕃茄炆牛尾（兩塊，不含骨，估）", g: 120, kcal: 528, p: 13.9, f: 56.5 },
    ],
    note: "實吃。沒量，按相偏高估。通心粉撈昨日牛尾汁，後面兩塊牛尾也吃了，蘿蔔沒吃。鹽未報。",
  },
  {
    date: "2026-12-14",
    meal: "點心",
    status: "ate",
    items: [
      { name: "白芭樂（連核吃）", g: 170, kcal: 68, p: 1.2, f: 0.2, c: 17.3, sugar: 0, fiber: 6.0 },
    ],
    note: "實吃。芭樂 170 g，連核吃。",
  },
];

// 每日目標：kcal 熱量、p 蛋白質、f 脂肪、c 碳水（克）；weight 目標體重（公斤）、weightBy 目標日期。
// bpSys、bpDia 血壓目標（上壓、下壓）；salt 鹽目標、saltCap 鹽的天花板；sugar 添加糖目標、sugarCap 添加糖上限；fiber 纖維至少要吃到的量（克）。
// 不想要哪一項就刪掉那一項，全部刪掉就不顯示目標和剩餘。
window.GOALS = { kcal: 1600, p: 105, f: 55, c: 185, weight: 78, salt: 5, saltCap: 7, sugar: 25, sugarCap: 50, fiber: 25, bpSys: 135, bpDia: 87 };
