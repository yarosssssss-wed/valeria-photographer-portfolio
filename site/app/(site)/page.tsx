import { PlaceholderPhoto } from "@/components/PlaceholderPhoto";
import { SectionLabel } from "@/components/SectionLabel";
import { CtaLink } from "@/components/CtaLink";
import { PillButton } from "@/components/PillButton";
import { BadgeCta } from "@/components/BadgeCta";
import { getSiteSettings, getHomeCategories, resolveBookingHref } from "@/lib/data";
import Link from "next/link";

export default async function HomePage() {
  const [settings, categories] = await Promise.all([getSiteSettings(), getHomeCategories()]);
  const bookingHref = resolveBookingHref(settings.bookingUrl);

  const portraits = categories.find((c) => c.slug === "portraits");
  const weddings = categories.find((c) => c.slug === "weddings");
  const travel = categories.find((c) => c.slug === "travel");

  return (
    <>
      {/* ── Hero — сплит: инсетное героическое фото + текст в свободном поле, один циркульный CTA-акцент ── */}
      <section className="relative">
        {/* mobile */}
        <div className="md:hidden">
          <PlaceholderPhoto tone="ink" label="героический портрет" className="h-[280px] w-full" />
          <div className="relative px-5 py-7">
            <SectionLabel>Портреты · Свадьбы · Путешествия</SectionLabel>
            <h1 className="mt-3 font-display text-[30px] italic leading-[0.97]">
              {settings.heroHeadline}
            </h1>
            <BadgeCta
              href={bookingHref}
              className="absolute right-5 top-[-40px] h-20 w-20 text-[10px]"
            >
              Записаться
            </BadgeCta>
          </div>
        </div>
        {/* desktop */}
        <div className="hidden md:flex md:h-[600px]">
          <PlaceholderPhoto tone="ink" label="героический портрет" className="h-full w-[58%]" />
          <div className="relative flex w-[42%] flex-col justify-center px-12 py-16">
            <SectionLabel>Портреты · Свадьбы · Путешествия</SectionLabel>
            <h1 className="mt-4 font-display text-[52px] italic leading-[0.97] tracking-[-0.01em]">
              {settings.heroHeadline}
            </h1>
            {settings.heroSubtext && (
              <p className="mt-4.5 font-mono text-sm leading-[1.75] text-viridian/85">
                {settings.heroSubtext}
              </p>
            )}
            <BadgeCta href={bookingHref} className="absolute bottom-[-52px] right-8">
              Записаться
            </BadgeCta>
          </div>
        </div>
      </section>

      {/* ── Что я делаю — Портреты/Свадьбы на всю ширину, 50/50 ── */}
      <section className="pb-4 pt-16 md:pt-24">
        <SectionLabel className="px-5 md:px-12">Что я делаю</SectionLabel>
        <div className="mt-5 flex flex-col md:flex-row md:items-stretch">
          {portraits && (
            <Link href="/portfolio/portraits" className="block md:w-1/2">
              <PlaceholderPhoto
                tone="default"
                label="портреты — обложка"
                className="h-[220px] w-full md:h-[380px]"
              />
              <div className="px-5 md:pl-12 md:pr-0">
                <SectionLabel className="mt-4.5">01 — портреты</SectionLabel>
                <h3 className="mt-2 font-display text-[22px] leading-[0.97] md:text-[30px]">
                  {portraits.title}
                </h3>
                <p className="mt-2 max-w-[380px] font-mono text-sm leading-[1.75] text-viridian/85">
                  {portraits.description}
                </p>
              </div>
            </Link>
          )}
          {weddings && (
            <Link href="/portfolio/weddings" className="mt-6 block md:mt-0 md:w-1/2">
              <PlaceholderPhoto
                tone="warm"
                label="свадьбы — обложка"
                className="h-[220px] w-full md:h-[380px]"
              />
              <div className="px-5 md:pl-0 md:pr-12">
                <SectionLabel className="mt-4.5">02 — свадьбы</SectionLabel>
                <h3 className="mt-2 font-display text-[22px] leading-[0.97] md:text-[30px]">
                  {weddings.title}
                </h3>
                <p className="mt-2 font-mono text-sm leading-[1.75] text-viridian/85 md:max-w-[380px]">
                  {weddings.description}
                </p>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* ── О себе ── */}
      <section id="about" className="px-5 py-10 md:px-12 md:py-14">
        {/* mobile */}
        <div className="md:hidden">
          <SectionLabel>О себе</SectionLabel>
          <h2 className="mt-3 font-display text-2xl">
            {settings.displayName}
            {settings.yearsExperience ? `, ${settings.yearsExperience} лет в кадре` : ""}
          </h2>
          <p className="mt-2.5 font-mono text-sm leading-[1.75] text-viridian/85">
            {settings.aboutText}
          </p>
          <PlaceholderPhoto tone="cool" label="портрет автора" className="mt-3.5 h-[200px] w-full" />
        </div>
        {/* desktop */}
        <div className="hidden md:flex md:items-start md:gap-6">
          <div className="flex-1">
            <SectionLabel>О себе</SectionLabel>
            <h2 className="mt-3.5 font-display text-[32px]">{settings.aboutTitle ?? settings.displayName}</h2>
            {settings.visionText && (
              <p className="mt-2 font-mono text-sm text-viridian/55">{settings.visionText}</p>
            )}
            <p className="mt-3.5 max-w-[340px] font-mono text-sm leading-[1.75] text-viridian/85">
              {settings.aboutText}
            </p>
          </div>
          <PlaceholderPhoto tone="cool" label="портрет автора" className="h-[300px] w-[220px] shrink-0" />
          <PlaceholderPhoto
            tone="default"
            label="атмосферный кадр"
            className="mt-15 h-[240px] w-[180px] shrink-0"
          />
        </div>
      </section>

      {/* ── Путешествия — единственный full-bleed атмосферный блок, текст поверх фото (разрешённое исключение) ── */}
      {travel && (
        <>
          {/* mobile */}
          <div className="relative mb-6 md:hidden">
            <Link href="/portfolio/travel">
              <PlaceholderPhoto tone="warm" label="путешествия" className="h-[340px] w-full" />
            </Link>
            <div className="pointer-events-none absolute bottom-14 left-5 right-5">
              <SectionLabel>Путешествия</SectionLabel>
              <h2 className="mt-2 font-display text-2xl">{travel.title}</h2>
              <CtaLink href="/portfolio/travel" className="pointer-events-auto mt-3.5">
                Смотреть галерею →
              </CtaLink>
            </div>
          </div>
          {/* desktop */}
          <div className="relative hidden md:block">
            <Link href="/portfolio/travel">
              <PlaceholderPhoto tone="warm" label="путешествия — атмосферный блок" className="h-[420px] w-full" />
            </Link>
            <div className="pointer-events-none absolute bottom-14 left-16">
              <SectionLabel>Путешествия</SectionLabel>
              <h2 className="mt-2 font-display text-[56px] leading-[0.97]">{travel.title}</h2>
              <PillButton href="/portfolio/travel" className="pointer-events-auto mt-4">
                Смотреть галерею →
              </PillButton>
            </div>
          </div>
        </>
      )}
    </>
  );
}
