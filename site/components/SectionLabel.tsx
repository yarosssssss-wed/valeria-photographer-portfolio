export function SectionLabel({
  children,
  className = "",
  tone = "ink",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "ink" | "shell";
}) {
  return (
    <span
      className={`block font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${
        tone === "shell" ? "text-shell/55" : "text-viridian/60"
      } ${className}`}
    >
      {children}
    </span>
  );
}
