import type { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { MetaRow } from "@/components/MetaRow";
import { MonoLink } from "@/components/MonoLink";
import { CtaLink } from "@/components/CtaLink";
import { getSiteSettings, resolveBookingHref, socialDisplayLabel } from "@/lib/data";

export const metadata: Metadata = {
  title: "Контакты — Валерия",
  description: "Email, телефон, город, соцсети — без форм.",
};

export default async function ContactsPage() {
  const settings = await getSiteSettings();
  const bookingHref = resolveBookingHref(settings.bookingUrl);

  const socials = (
    [
      ["instagramUrl", settings.instagramUrl],
      ["telegramUrl", settings.telegramUrl],
      ["whatsappUrl", settings.whatsappUrl],
      ["vkUrl", settings.vkUrl],
    ] as [string, string | null][]
  ).filter((s): s is [string, string] => Boolean(s[1]));

  return (
    <div className="relative overflow-hidden px-5 pb-16 pt-8 md:px-12 md:pb-24 md:pt-20">
      <h1
        className="pointer-events-none absolute left-5 top-4 select-none whitespace-nowrap font-display italic leading-[0.85] text-[64px] text-viridian/13 md:left-11 md:top-5 md:text-[130px]"
        aria-hidden="true"
      >
        на связи
      </h1>
      <SectionLabel className="relative block">Контакты</SectionLabel>

      <div className="relative mt-20 max-w-[460px] md:mt-[150px]">
        <MetaRow label="Email">
          <MonoLink href={`mailto:${settings.email}`}>{settings.email}</MonoLink>
        </MetaRow>
        {settings.phone && (
          <MetaRow label="Телефон">
            <MonoLink href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`}>
              {settings.phone}
            </MonoLink>
          </MetaRow>
        )}
        {settings.city && (
          <MetaRow label="Город">
            <span className="font-mono text-[15px] text-viridian">{settings.city}</span>
          </MetaRow>
        )}
      </div>

      {socials.length > 0 && (
        <div className="relative mt-7 max-w-[460px] md:mt-9">
          <SectionLabel>Соцсети</SectionLabel>
          <div className="mt-1.5">
            {socials.map(([key, url]) => (
              <MetaRow key={key} label={SOCIAL_TITLES[key]}>
                <MonoLink href={url} target="_blank" rel="noopener noreferrer">
                  {socialDisplayLabel(key, url)}
                </MonoLink>
              </MetaRow>
            ))}
          </div>
        </div>
      )}

      <CtaLink href={bookingHref} className="relative mt-6 block w-fit md:mt-8">
        Записаться
      </CtaLink>
    </div>
  );
}

const SOCIAL_TITLES: Record<string, string> = {
  instagramUrl: "Instagram",
  telegramUrl: "Telegram",
  whatsappUrl: "WhatsApp",
  vkUrl: "VK",
};
