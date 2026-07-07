"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV_ITEMS } from "@/lib/nav";

export function Nav({ displayName, city }: { displayName: string; city: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop — боковая рейл-навигация, зафиксирована слева (эталон 1b) */}
      <div className="fixed inset-y-0 left-0 z-20 hidden w-16 flex-col items-center justify-between border-r border-stone bg-shell py-6.5 md:flex">
        <span
          className="font-display text-[19px] italic"
          style={{ writingMode: "vertical-rl" }}
        >
          {displayName}
        </span>
        <ul className="flex flex-col gap-6.5 list-none m-0 p-0">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block font-mono text-[10px] font-medium uppercase tracking-[0.16em] opacity-70 transition-opacity hover:opacity-100"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <span
          className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-viridian/60"
          style={{ writingMode: "vertical-rl" }}
        >
          {city}
        </span>
      </div>

      {/* Mobile — верхний бар + выдвижное меню */}
      <div className="flex items-center justify-between border-b border-stone px-5 py-4 md:hidden">
        <Link href="/" className="font-display text-[19px] italic">
          {displayName}
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-viridian/70"
        >
          Меню ≡
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-30 flex flex-col bg-shell md:hidden"
        >
          <div className="flex items-center justify-between border-b border-stone px-5 py-4">
            <span className="font-display text-[19px] italic">{displayName}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Закрыть меню"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-viridian/70"
            >
              Закрыть ✕
            </button>
          </div>
          <ul className="flex flex-1 flex-col justify-center gap-7 px-8 list-none m-0">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-3xl italic"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
