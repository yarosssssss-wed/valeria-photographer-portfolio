import type { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { CtaLink } from "@/components/CtaLink";
import { PlaceholderPhoto } from "@/components/PlaceholderPhoto";
import {
  getServicePackages,
  getSiteSettings,
  resolveBookingHref,
  formatPrice,
  parseFeatures,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Услуги и цены — Валерия",
  description: "Портрет, свадьба, дорога — форматы съёмки и цены.",
};

export default async function UslugiPage() {
  const [packages, settings] = await Promise.all([getServicePackages(), getSiteSettings()]);
  const bookingHref = resolveBookingHref(settings.bookingUrl);

  const featured = packages.find((p) => parseFeatures(p.features).length > 0) ?? packages[0];
  const compact = packages.filter((p) => p.id !== featured?.id);

  return (
    <div className="pb-16 md:pb-16">
      <div className="px-5 pb-2 pt-6 md:px-12 md:pt-18">
        <SectionLabel>Услуги и цены</SectionLabel>
        <p className="mt-3 max-w-[480px] font-mono text-sm leading-[1.75] text-viridian/85">
          Три формата съёмки — портрет, свадьба, дорога. Цена ниже — ориентир, точная стоимость
          после короткого созвона.
        </p>
      </div>

      {featured && (
        <div className="mt-5 flex flex-col gap-6 px-5 md:mt-10 md:flex-row md:items-start md:gap-10 md:px-12">
          <div className="relative md:w-[42%]">
            <PlaceholderPhoto
              tone="ink"
              label={`${featured.title.toLowerCase()} — кадр`}
              className="h-[220px] w-full md:h-[380px]"
            />
            <div className="absolute -bottom-7 -right-7 hidden h-[110px] w-[110px] shadow-[var(--shadow-detail)] md:block">
              <PlaceholderPhoto
                tone="warm"
                label="деталь"
                labelClassName="text-[8px] px-1.5 py-1"
                className="h-full w-full"
              />
            </div>
          </div>
          <div className="md:w-[58%] md:pt-2">
            <SectionLabel>Основной пакет</SectionLabel>
            <h2 className="mt-3 font-display text-[28px] md:mt-3.5 md:text-[44px]">
              {featured.title}
            </h2>
            <div className="mt-3 flex items-baseline gap-2.5 md:mt-4">
              <span className="font-mono text-lg font-medium md:text-[22px]">
                {formatPrice(featured.priceFrom)}
              </span>
              {featured.priceNote && (
                <span className="font-mono text-sm text-viridian/50">{featured.priceNote}</span>
              )}
            </div>
            <div className="mt-3.5 flex flex-col gap-1.5 md:mt-5 md:gap-2">
              {parseFeatures(featured.features).map((f) => (
                <p key={f} className="font-mono text-sm leading-[1.75] text-viridian/85">
                  — {f}
                </p>
              ))}
            </div>
            <CtaLink href={bookingHref} className="mt-4.5 md:mt-6">
              Записаться
            </CtaLink>
          </div>
        </div>
      )}

      <div className="mt-2 px-5 md:mt-2 md:px-12">
        {compact.map((p) => (
          <div
            key={p.id}
            className="flex items-baseline justify-between gap-6 border-b border-stone py-4.5 last:border-b-0"
          >
            <div>
              <span className="font-display text-xl">{p.title}</span>
              {p.priceNote && (
                <div className="mt-1 font-mono text-[12.5px] text-viridian/60">{p.priceNote}</div>
              )}
            </div>
            <span className="whitespace-nowrap font-mono text-sm">{formatPrice(p.priceFrom)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
