import Link from "next/link";

export function CtaLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-viridian underline decoration-viridian underline-offset-[5px] transition-opacity hover:opacity-70 ${className}`}
    >
      {children}
    </Link>
  );
}
