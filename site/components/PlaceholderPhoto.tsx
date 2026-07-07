import type { PlaceholderTone } from "@/lib/placeholder";

const TONE_GRADIENTS: Record<PlaceholderTone, string> = {
  default:
    "repeating-linear-gradient(135deg, var(--color-stone) 0 22px, var(--color-shell) 22px 44px)",
  cool: "repeating-linear-gradient(135deg, var(--color-sky) 0 22px, var(--color-shell) 22px 44px)",
  warm: "repeating-linear-gradient(135deg, var(--color-honeydew) 0 22px, var(--color-shell) 22px 44px)",
  ink: "repeating-linear-gradient(135deg, #2a3a37 0 22px, #3d514c 22px 44px)",
};

type PlaceholderPhotoProps = {
  tone?: PlaceholderTone;
  label: string;
  className?: string;
  style?: React.CSSProperties;
  labelClassName?: string;
};

/**
 * Тонированный плейсхолдер вместо реальной фотографии — тот же приём, что и в
 * утверждённом макете (project/Портфолио фотографа.dc.html): диагональный
 * градиент в фирменном тоне + подпись, что здесь должно быть на месте кадра.
 * Заменить на next/image, когда появятся реальные фото (см. Image.url в БД).
 */
export function PlaceholderPhoto({
  tone = "default",
  label,
  className = "",
  style,
  labelClassName = "",
}: PlaceholderPhotoProps) {
  const isInk = tone === "ink";
  return (
    <div
      className={`relative overflow-hidden rounded-[var(--radius-photo)] ${className}`}
      style={{ backgroundImage: TONE_GRADIENTS[tone], ...style }}
    >
      <span
        className={`absolute left-3.5 bottom-3.5 rounded-[2px] px-2.5 py-1.5 font-mono text-[10.5px] leading-[1.4] ${
          isInk ? "bg-viridian/55 text-shell" : "bg-shell/88 text-viridian"
        } ${labelClassName}`}
      >
        {label}
      </span>
    </div>
  );
}
