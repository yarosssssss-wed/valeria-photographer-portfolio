export function MetaRow({
  label,
  children,
  className = "",
  tone = "ink",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
  tone?: "ink" | "shell";
}) {
  const border = tone === "shell" ? "border-shell/18" : "border-stone";
  return (
    <div
      className={`flex items-baseline justify-between gap-6 border-b py-4.5 last:border-b-0 ${border} ${className}`}
    >
      <span
        className={`font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${
          tone === "shell" ? "text-shell" : "text-viridian"
        }`}
      >
        {label}
      </span>
      {children}
    </div>
  );
}
