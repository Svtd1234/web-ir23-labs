const minutesAgo = (minutes) => Date.now() - minutes * 60 * 1000;

export const stadiums = [
  { id: 1, name: 'НСК «Олімпійський», Київ', spectators: 70050, lighting: 2200, updatedAt: minutesAgo(12) },
  { id: 2, name: 'Арена Львів', spectators: 34915, lighting: 1800, updatedAt: minutesAgo(45) },
  { id: 3, name: 'Донбас Арена, Донецьк', spectators: 52187, lighting: 2000, updatedAt: minutesAgo(5) },
  { id: 4, name: 'Чорноморець, Одеса', spectators: 34164, lighting: 1600, updatedAt: minutesAgo(130) },
  { id: 5, name: 'Металіст, Харків', spectators: 40003, lighting: 1750, updatedAt: minutesAgo(3) },
  { id: 6, name: 'Дніпро-Арена, Дніпро', spectators: 31003, lighting: 1900, updatedAt: minutesAgo(20) },
  { id: 7, name: 'Динамо ім. Лобановського, Київ', spectators: 16873, lighting: 1500, updatedAt: minutesAgo(60) },
  { id: 8, name: 'Ювілейний, Суми', spectators: 25830, lighting: 1400, updatedAt: minutesAgo(240) },
  { id: 9, name: 'Арена Буковина, Чернівці', spectators: 12000, lighting: 1300, updatedAt: minutesAgo(1440) },
  { id: 10, name: 'Центральний, Миколаїв', spectators: 16100, lighting: 1250, updatedAt: minutesAgo(2880) },
  { id: 11, name: 'Колос, Ковалівка', spectators: 5000, lighting: 1200, updatedAt: minutesAgo(30) },
  { id: 12, name: 'Поділля, Хмельницький', spectators: 7500, lighting: 1100, updatedAt: minutesAgo(4320) },
];
