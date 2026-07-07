import Link from "next/link";

export function PillButton({
  href,
  children,
  variant = "outline",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "outline" | "solid";
  className?: string;
}) {
  const base =
    "inline-block rounded-full border border-viridian px-6.5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] transition-colors duration-200";
  const styles =
    variant === "solid"
      ? "bg-viridian text-shell hover:bg-transparent hover:text-viridian"
      : "bg-transparent text-viridian hover:bg-viridian hover:text-shell";
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}
