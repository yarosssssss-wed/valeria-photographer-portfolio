type MonoLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  tone?: "ink" | "shell";
};

const TONE_CLASSES = {
  ink: "text-viridian hover:border-viridian",
  shell: "text-shell hover:border-shell",
};

export function MonoLink({ tone = "ink", className = "", children, ...props }: MonoLinkProps) {
  return (
    <a
      className={`border-b border-transparent font-mono text-[15px] transition-colors ${TONE_CLASSES[tone]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
