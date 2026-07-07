// Статические константы без серверных зависимостей — безопасно для клиентских компонентов.

export const NAV_ITEMS = [
  { label: "Главная", href: "/" },
  { label: "О себе", href: "/#about" },
  { label: "Портреты", href: "/portfolio/portraits" },
  { label: "Свадьбы", href: "/portfolio/weddings" },
  { label: "Путешествия", href: "/portfolio/travel" },
  { label: "Услуги", href: "/uslugi" },
  { label: "Контакты", href: "/contacts" },
];

export const SOCIAL_LABELS: Record<string, string> = {
  instagramUrl: "Instagram",
  telegramUrl: "Telegram",
  whatsappUrl: "WhatsApp",
  vkUrl: "VK",
};
