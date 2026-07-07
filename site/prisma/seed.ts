import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

type PlaceholderSeed = {
  storageKey: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  order: number;
};

const portraitImages: PlaceholderSeed[] = [
  { storageKey: "portraits-1", alt: "Ирина, студийный свет", caption: "Ирина, студийный свет", width: 1000, height: 1360, order: 1 },
  { storageKey: "portraits-2", alt: "Портрет у окна", caption: "Портрет у окна", width: 1000, height: 1040, order: 2 },
  { storageKey: "portraits-3", alt: "Деталь — руки", caption: "Деталь — руки", width: 1000, height: 760, order: 3 },
  { storageKey: "portraits-4", alt: "Портрет в интерьере", caption: "Портрет в интерьере", width: 1000, height: 1040, order: 4 },
  { storageKey: "portraits-5", alt: "Чёрно-белый кадр", caption: "Чёрно-белый кадр", width: 1000, height: 1360, order: 5 },
  { storageKey: "portraits-6", alt: "Портрет на улице", caption: "Портрет на улице", width: 1000, height: 760, order: 6 },
  { storageKey: "portraits-7", alt: "Дневной свет", caption: "Дневной свет", width: 1000, height: 1040, order: 7 },
  { storageKey: "portraits-8", alt: "Крупный план", caption: "Крупный план", width: 1000, height: 760, order: 8 },
  { storageKey: "portraits-9", alt: "Портрет, вечер", caption: "Портрет, вечер", width: 1000, height: 1360, order: 9 },
];

const weddingImages: PlaceholderSeed[] = [
  { storageKey: "weddings-1", alt: "Сборы невесты", caption: "Сборы невесты", width: 1000, height: 1360, order: 1 },
  { storageKey: "weddings-2", alt: "Клятвы", caption: "Клятвы", width: 1000, height: 1040, order: 2 },
  { storageKey: "weddings-3", alt: "Деталь — кольца", caption: "Деталь — кольца", width: 1000, height: 760, order: 3 },
  { storageKey: "weddings-4", alt: "Первый танец", caption: "Первый танец", width: 1000, height: 1360, order: 4 },
  { storageKey: "weddings-5", alt: "Вечерний свет", caption: "Вечерний свет", width: 1000, height: 1040, order: 5 },
  { storageKey: "weddings-6", alt: "Гости, смех", caption: "Гости, смех", width: 1000, height: 760, order: 6 },
];

const travelImages: PlaceholderSeed[] = [
  { storageKey: "travel-1", alt: "Дорога, рассвет", caption: "Дорога, рассвет", width: 1000, height: 1360, order: 1 },
  { storageKey: "travel-2", alt: "Побережье", caption: "Побережье", width: 1000, height: 1040, order: 2 },
  { storageKey: "travel-3", alt: "Деталь — карта", caption: "Деталь — карта", width: 1000, height: 760, order: 3 },
  { storageKey: "travel-4", alt: "Горная тропа", caption: "Горная тропа", width: 1000, height: 1360, order: 4 },
  { storageKey: "travel-5", alt: "Вечер в пути", caption: "Вечер в пути", width: 1000, height: 1040, order: 5 },
];

async function main() {
  // Полный сброс — сид идемпотентен для локальной разработки.
  await prisma.servicePackage.deleteMany();
  await prisma.siteSettings.deleteMany();
  await prisma.image.deleteMany();
  await prisma.category.deleteMany();

  const portraits = await prisma.category.create({
    data: {
      slug: "portraits",
      title: "Портреты",
      description: "Один человек, естественный свет и тишина в кадре.",
      order: 1,
      showOnHome: true,
    },
  });

  const weddings = await prisma.category.create({
    data: {
      slug: "weddings",
      title: "Свадьбы",
      description: "Целый день, собранный в историю без постановочных поз.",
      order: 2,
      showOnHome: true,
    },
  });

  const travel = await prisma.category.create({
    data: {
      slug: "travel",
      title: "Путешествия",
      description: "Здесь нет клиентов, только свет и настроение.",
      order: 3,
      showOnHome: true,
    },
  });

  const categoryImages: [{ id: number }, PlaceholderSeed[]][] = [
    [portraits, portraitImages],
    [weddings, weddingImages],
    [travel, travelImages],
  ];

  for (const [category, images] of categoryImages) {
    await prisma.image.createMany({
      data: images.map((img) => ({
        categoryId: category.id,
        storageKey: img.storageKey,
        url: `/placeholders/${img.storageKey}.jpg`,
        alt: img.alt,
        caption: img.caption,
        width: img.width,
        height: img.height,
        order: img.order,
      })),
    });
  }

  const heroImage = await prisma.image.findFirst({ where: { categoryId: portraits.id, order: 1 } });
  const portraitsCover = await prisma.image.findFirst({ where: { categoryId: portraits.id, order: 2 } });
  const weddingsCover = await prisma.image.findFirst({ where: { categoryId: weddings.id, order: 1 } });
  const travelCover = await prisma.image.findFirst({ where: { categoryId: travel.id, order: 1 } });

  await prisma.category.update({ where: { id: portraits.id }, data: { coverImageId: portraitsCover?.id } });
  await prisma.category.update({ where: { id: weddings.id }, data: { coverImageId: weddingsCover?.id } });
  await prisma.category.update({ where: { id: travel.id }, data: { coverImageId: travelCover?.id } });

  await prisma.siteSettings.create({
    data: {
      id: 1,
      displayName: "Валерия",
      heroHeadline: "Тишина в кадре, честность в свете",
      heroSubtext: "Плёночная эстетика без постановки — портрет, свадьба, дорога.",
      heroImageId: heroImage?.id,
      aboutTitle: "Валерия",
      aboutText:
        "Я не выстраиваю кадры — я их узнаю. Мне важно, чтобы человек оставался собой, а не позировал.",
      yearsExperience: 9,
      visionText: "Москва и область · 9 лет в кадре",
      email: "hello@valeria.photo",
      phone: "+7 999 123-45-67",
      city: "Москва и область",
      instagramUrl: "https://instagram.com/valeria.photo",
      telegramUrl: "https://t.me/valeria_photo",
      whatsappUrl: "https://wa.me/79991234567",
      vkUrl: "https://vk.com/valeria.photo",
      bookingUrl: null,
      seoTitle: "Валерия — фотограф. Портреты, свадьбы, путешествия",
      seoDescription:
        "Тёплая, честная плёночная эстетика. Портретная и свадебная съёмка в Москве и области.",
    },
  });

  await prisma.servicePackage.createMany({
    data: [
      {
        categoryId: weddings.id,
        title: "Свадебный день",
        priceFrom: 45000,
        priceNote: "за проект",
        features: [
          "полный день съёмки, без ограничения по времени",
          "приватная онлайн-галерея",
          "обработка 2 недели",
          "консультация по локациям и таймингу",
        ].join("\n"),
        order: 1,
        published: true,
      },
      {
        categoryId: portraits.id,
        title: "Портретная сессия",
        priceFrom: 12000,
        priceNote: "90 минут · студия или улица",
        order: 2,
        published: true,
      },
      {
        categoryId: travel.id,
        title: "Фотопроект в поездке",
        priceFrom: null,
        priceNote: "маршрут и даты — индивидуально",
        order: 3,
        published: true,
      },
    ],
  });

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
