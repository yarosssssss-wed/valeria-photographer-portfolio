// Чистые утилиты без серверных зависимостей (Prisma) — безопасно для клиентских компонентов.

const TONES = ["default", "cool", "warm", "ink"] as const;
export type PlaceholderTone = (typeof TONES)[number];

/** Placeholder-фото не несут реального тона в БД — выводим детерминированно из id,
 *  чтобы визуальный ритм (чередование тонов) оставался стабильным между рендерами. */
export function toneForImage(id: number): PlaceholderTone {
  return TONES[id % TONES.length];
}
