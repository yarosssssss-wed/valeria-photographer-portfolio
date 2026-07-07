import Link from "next/link";

export function BadgeCta({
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
      className={`flex h-26 w-26 items-center justify-center rounded-full bg-viridian text-center font-mono text-[11px] font-medium uppercase leading-[1.3] tracking-[0.1em] text-shell shadow-[var(--shadow-badge)] transition-opacity hover:opacity-85 ${className}`}
    >
      {children}
    </Link>
  );
}
