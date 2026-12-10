// All facts come from veon/client.json (company.contacts, company.products_services, company.legal_name, socials).
// Nothing here is invented: no ratings, reviews, counters or claims about the call centre's hours.

export const phones = {
  main: { label: "(044) 204-40-40", href: "tel:+380442044040" },
  urgent: { label: "2044", href: "tel:2044" },
  mobile: [
    { label: "(093) 204-41-41", href: "tel:+380932044141" },
    { label: "(096) 204-41-41", href: "tel:+380962044141" },
    { label: "(099) 204-41-41", href: "tel:+380992044141" },
  ],
} as const;

export const messengers = [
  { label: "Telegram", note: "канал мережі", href: "https://t.me/Oxford_Medical_Kyiv" },
  { label: "Messenger", note: "Facebook", href: "https://m.me/Oxford_Medical_Kyiv" },
] as const;

export const emails = [
  { label: "partner@oxford-med.com.ua", note: "партнерам" },
  { label: "quality@oxford-med.com.ua", note: "якість обслуговування" },
  { label: "hr@oxford-med.com.ua", note: "вакансії" },
] as const;

// socials with status "confirmed" only
export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/oxfordmedical_kyiv/" },
  { label: "Facebook", href: "https://www.facebook.com/oxford.ua/" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCZsEmCdQ-0eviMuzAFNGCCQ" },
  { label: "TikTok", href: "https://www.tiktok.com/@oxford_medical" },
  { label: "Telegram", href: "https://t.me/Oxford_Medical_Kyiv" },
] as const;

export const legal = {
  name: "ТОВ «Клініка Оксфорд Медікал»",
  code: "36158586",
} as const;

export interface Clinic {
  id: string;
  address: string;
  city: "Київ" | "Ірпінь";
  metro: string | null;
  lat: number;
  lon: number;
  hours: string;
  allDay: boolean;
  note?: string;
  /** schema.org openingHours, translated 1:1 from `hours` */
  oh: string[];
}

// company.contacts.clinics (source: /ua/kliniky/, JSON-LD and map markup). Kyiv first, Irpin last.
export const clinics: Clinic[] = [
  { id: "berezniakivska", address: "вул. Березняківська, 30б", city: "Київ", metro: "Лівобережна", lat: 50.4278, lon: 30.6114, hours: "Цілодобово", allDay: true, note: "цілодобовий стаціонар", oh: ["Mo-Su 00:00-23:59"] },
  { id: "parkovo-syretska", address: "вул. Парково-Сирецька, 7А", city: "Київ", metro: "Дорогожичі", lat: 50.4661, lon: 30.4396, hours: "Пн–Нд 8:00–20:00", allDay: false, oh: ["Mo-Su 08:00-20:00"] },
  { id: "malaniuka", address: "вул. Євгена Маланюка, 101", city: "Київ", metro: "Лівобережна", lat: 50.4611, lon: 30.5807, hours: "Пн–Сб 8:00–20:00, Нд вихідний", allDay: false, oh: ["Mo-Sa 08:00-20:00"] },
  { id: "verkhohliada", address: "вул. Андрія Верхогляда, 14Б", city: "Київ", metro: "Звіринецька", lat: 50.4118, lon: 30.5447, hours: "Пн–Сб 8:00–20:00", allDay: false, oh: ["Mo-Sa 08:00-20:00"] },
  { id: "hlybochytska", address: "вул. Глибочицька, 40х", city: "Київ", metro: "Лук’янівська", lat: 50.4612, lon: 30.4975, hours: "Пн–Нд 8:00–20:00", allDay: false, oh: ["Mo-Su 08:00-20:00"] },
  { id: "ostrozkykh", address: "вул. Князів Острозьких, 46/2", city: "Київ", metro: "Кловська", lat: 50.4397, lon: 30.5451, hours: "Пн–Пт 8:00–20:00, Сб 8:00–18:00, Нд 9:00–15:00", allDay: false, oh: ["Mo-Fr 08:00-20:00", "Sa 08:00-18:00", "Su 09:00-15:00"] },
  { id: "lypkivskoho", address: "вул. Василя Липківського, 38", city: "Київ", metro: "Вокзальна", lat: 50.4329, lon: 30.4754, hours: "Пн–Нд 8:00–20:00", allDay: false, oh: ["Mo-Su 08:00-20:00"] },
  { id: "hryshka", address: "вул. Михайла Гришка, 1", city: "Київ", metro: "Позняки", lat: 50.3967, lon: 30.6303, hours: "Пн–Нд 8:00–20:00", allDay: false, note: "травмпункт цілодобово", oh: ["Mo-Su 08:00-20:00"] },
  { id: "olesia", address: "вул. Олександра Олеся, 2", city: "Київ", metro: "Оболонь, Нивки", lat: 50.4988, lon: 30.4260, hours: "Пн–Нд 8:00–20:00", allDay: false, oh: ["Mo-Su 08:00-20:00"] },
  { id: "pavlivska", address: "вул. Павлівська, 26/41", city: "Київ", metro: "Лук’янівська", lat: 50.4521, lon: 30.4862, hours: "Пн–Нд 8:00–20:00", allDay: false, oh: ["Mo-Su 08:00-20:00"] },
  { id: "predslavynska", address: "вул. Предславинська, 29", city: "Київ", metro: "Печерська", lat: 50.4244, lon: 30.5215, hours: "Пн–Пт 8:00–20:00, Сб 8:00–18:00, Нд вихідний", allDay: false, oh: ["Mo-Fr 08:00-20:00", "Sa 08:00-18:00"] },
  { id: "sribnokilska", address: "вул. Срібнокільська, 20", city: "Київ", metro: "Осокорки", lat: 50.3985, lon: 30.6176, hours: "Пн–Сб 8:00–20:00, Нд 8:00–14:00", allDay: false, oh: ["Mo-Sa 08:00-20:00", "Su 08:00-14:00"] },
  { id: "obolonska-naberezhna", address: "Оболонська набережна, 1, корп. 2", city: "Київ", metro: "Оболонь", lat: 50.4918, lon: 30.5277, hours: "Пн–Сб 8:00–20:00, Нд 8:00–18:00", allDay: false, oh: ["Mo-Sa 08:00-20:00", "Su 08:00-18:00"] },
  { id: "kramskoho", address: "вул. Івана Крамського, 9", city: "Київ", metro: "Житомирська", lat: 50.4535, lon: 30.3728, hours: "Пн–Сб 8:00–20:00, Нд 9:00–15:00", allDay: false, oh: ["Mo-Sa 08:00-20:00", "Su 09:00-15:00"] },
  { id: "irpin", address: "вул. Університетська, 2/1, корп. 3", city: "Ірпінь", metro: null, lat: 50.5080, lon: 30.2333, hours: "Пн–Сб 8:00–20:00, Нд 8:00–16:00", allDay: false, oh: ["Mo-Sa 08:00-20:00", "Su 08:00-16:00"] },
];

export const routeHref = (c: Clinic) => `https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lon}`;

// company.products_services[0]: the «Відділення» menu, grouped for reading (composition of groups — client decision).
export const directionGroups: { title: string; items: string[] }[] = [
  { title: "Сімейна медицина і педіатрія", items: ["Сімейний лікар", "Педіатрія", "Вакцинація", "Безкоштовні послуги за програмою НСЗУ"] },
  { title: "Лікарі-спеціалісти", items: ["Алергологія", "Гастроентерологія", "Гематологія", "Дерматологія", "Ендокринологія", "Кардіологія", "Неврологія", "Нефрологія", "Офтальмологія", "Психотерапія", "Ревматологія", "Урологія"] },
  { title: "Жіноче здоров’я і ЕКЗ", items: ["Гінекологія", "Мамологія", "ЕКЗ"] },
  { title: "Діагностика", items: ["Аналізи", "Цитологія", "Рентген", "МРТ", "Ендоскопія", "Check-up"] },
  { title: "Хірургія і стаціонар", items: ["Хірургія", "Судинна хірургія", "Проктологія", "Травматологія", "Приймальне відділення", "Інтенсивна терапія", "Терапевтичний стаціонар", "Фізіотерапія"] },
  { title: "Стоматологія та естетична медицина", items: ["Стоматологія", "Дитяча стоматологія", "Косметологія", "Пластична хірургія"] },
  { title: "Вдома й онлайн", items: ["Виїзні послуги", "Онлайн-консультація"] },
];

// company.products_services: prices shown on the client's homepage (2026-12-09)
export const checkups = [
  { name: "Ендокринологічний Check-up", price: "5 043" },
  { name: "Кардіологічний Check-up L", price: "5 608" },
  { name: "Гінекологічний Check-up", price: "6 730" },
  { name: "Чоловічий Check-up", price: "9 563" },
  { name: "Жіночий Check-up", price: "13 010" },
] as const;
