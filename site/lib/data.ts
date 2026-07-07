import { prisma } from "@/lib/prisma";

export { NAV_ITEMS, SOCIAL_LABELS } from "@/lib/nav";

export async function getSiteSettings() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: 1 },
    include: { heroImage: true },
  });
  if (!settings) {
    throw new Error("SiteSettings singleton is missing — run `npx tsx prisma/seed.ts`.");
  }
  return settings;
}

export async function getHomeCategories() {
  return prisma.category.findMany({
    where: { showOnHome: true },
    orderBy: { order: "asc" },
    include: { coverImage: true },
  });
}

export async function getCategoryBySlug(slug: string) {
  return prisma.category.findUnique({
    where: { slug },
    include: {
      images: { orderBy: { order: "asc" } },
    },
  });
}

export async function getAllCategorySlugs() {
  const categories = await prisma.category.findMany({ select: { slug: true } });
  return categories.map((c) => c.slug);
}

export async function getServicePackages() {
  return prisma.servicePackage.findMany({
    where: { published: true },
    orderBy: { order: "asc" },
    include: { category: { include: { coverImage: true } } },
  });
}

/** Booking CTA — задел под Dikidi (bookingUrl); пока пусто, ведёт на контакты. */
export function resolveBookingHref(bookingUrl: string | null | undefined) {
  return bookingUrl && bookingUrl.length > 0 ? bookingUrl : "/contacts";
}

export function formatPrice(priceFrom: number | null): string {
  if (priceFrom == null) return "по запросу";
  return `от ${priceFrom.toLocaleString("ru-RU")} ₽`;
}

export function parseFeatures(features: string | null): string[] {
  if (!features) return [];
  return features.split("\n").map((f) => f.trim()).filter(Boolean);
}

/** Читаемая подпись для ссылки на соцсеть/мессенджер — то же решение, что в «О себе»
 *  (текстовая ссылка вместо иконки-кнопки), только выведенная из хранимого URL. */
export function socialDisplayLabel(key: string, url: string): string {
  if (key === "whatsappUrl") return "написать";
  try {
    const u = new URL(url);
    const path = u.pathname.replace(/^\/+/, "").replace(/\/+$/, "");
    if (key === "instagramUrl" || key === "telegramUrl") return `@${path}`;
    return `${u.host}${path ? "/" + path : ""}`;
  } catch {
    return url;
  }
}

export type { PlaceholderTone } from "@/lib/placeholder";
export { toneForImage } from "@/lib/placeholder";
