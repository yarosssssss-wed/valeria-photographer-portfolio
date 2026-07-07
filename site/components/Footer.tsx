import { SOCIAL_LABELS } from "@/lib/data";

type FooterProps = {
  displayName: string;
  email: string;
  phone: string | null;
  city: string | null;
  socials: { key: string; url: string }[];
};

export function Footer({ displayName, email, phone, city, socials }: FooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-viridian px-5 pb-7.5 pt-13 text-shell md:px-12">
      <div className="flex flex-wrap gap-14">
        <div>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-shell/55">
            Контакты
          </span>
          <p className="mt-3 font-mono text-sm leading-[1.75] text-shell/90">
            {email}
            {phone && (
              <>
                <br />
                {phone}
              </>
            )}
            {city && (
              <>
                <br />
                {city}
              </>
            )}
          </p>
        </div>
        {socials.length > 0 && (
          <div>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-shell/55">
              Соцсети
            </span>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.key}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-shell/35 px-4.5 py-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-shell no-underline transition-colors hover:bg-shell/12"
                >
                  {SOCIAL_LABELS[s.key] ?? s.key}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="mt-9 flex justify-between border-t border-shell/18 pt-5 font-mono text-[11px] leading-[1.4] text-shell/55">
        <span>© {year} {displayName}</span>
        <span>Фото · {city ?? ""}</span>
      </div>
    </footer>
  );
}
