// 每量一次血壓一筆，早晚各量就寫兩筆，例如：
// { date: "2026-12-06", time: "07:30", sys: 132, dia: 86, pulse: 72 },
// sys 上壓（收縮壓）、dia 下壓（舒張壓）、pulse 心率；time 和 pulse 可以不寫。
// 順序不用理，頁面會按日期排。
window.BP = [
  { date: "2026-12-06", time: "晚", sys: 128, dia: 89, pulse: 85 },
  { date: "2026-12-06", time: "晚", sys: 131, dia: 90, pulse: 87 },
  { date: "2026-12-07", time: "早", sys: 129, dia: 96, pulse: 77 },
  { date: "2026-12-08", time: "早", sys: 134, dia: 99, pulse: 81 },
  { date: "2026-12-08", time: "晚", sys: 122, dia: 89, pulse: 80 },
  { date: "2026-12-08", time: "晚", sys: 125, dia: 88, pulse: 84 },
  { date: "2026-12-09", time: "早", sys: 129, dia: 96 },
  { date: "2026-12-10", time: "早", sys: 123, dia: 91 },
  { date: "2026-12-10", time: "晚", sys: 128, dia: 86 },
  { date: "2026-12-11", time: "早", sys: 125, dia: 96 },
  { date: "2026-12-11", time: "晚", sys: 129, dia: 88 },
  { date: "2026-12-12", time: "早", sys: 126, dia: 91 },
  { date: "2026-12-12", time: "晚", sys: 134, dia: 90 },
  { date: "2026-12-13", time: "早", sys: 125, dia: 91 },
  { date: "2026-12-13", time: "晚", sys: 127, dia: 91 },
  { date: "2026-12-14", time: "早", sys: 129, dia: 94 },
  { date: "2026-12-14", time: "晚", sys: 142, dia: 99 },
];
