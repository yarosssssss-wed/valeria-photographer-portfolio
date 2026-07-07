import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { getSiteSettings } from "@/lib/data";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  const socials = (
    [
      ["instagramUrl", settings.instagramUrl],
      ["telegramUrl", settings.telegramUrl],
      ["whatsappUrl", settings.whatsappUrl],
      ["vkUrl", settings.vkUrl],
    ] as [string, string | null][]
  )
    .filter((s): s is [string, string] => Boolean(s[1]))
    .map(([key, url]) => ({ key, url }));

  return (
    <>
      <Nav displayName={settings.displayName} city={settings.city ?? ""} />
      <div className="md:pl-16">
        <main>{children}</main>
        <Footer
          displayName={settings.displayName}
          email={settings.email}
          phone={settings.phone}
          city={settings.city}
          socials={socials}
        />
      </div>
    </>
  );
}
