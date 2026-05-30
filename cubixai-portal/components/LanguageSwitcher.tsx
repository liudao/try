"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

const labels: Record<Locale, string> = { zh: "中文", en: "EN" };

export default function LanguageSwitcher({ lang }: { lang: Locale }) {
  const pathname = usePathname();

  function pathFor(target: Locale) {
    const segments = pathname.split("/");
    // segments[0] === "" , segments[1] === current locale
    segments[1] = target;
    return segments.join("/") || `/${target}`;
  }

  return (
    <div className="flex items-center rounded-full border border-slate-700 p-0.5 text-xs font-semibold">
      {locales.map((loc) => {
        const active = loc === lang;
        return (
          <Link
            key={loc}
            href={pathFor(loc)}
            className={
              active
                ? "rounded-full bg-brand-500 px-3 py-1 text-white"
                : "rounded-full px-3 py-1 text-slate-400 hover:text-slate-200"
            }
            aria-current={active ? "true" : undefined}
          >
            {labels[loc]}
          </Link>
        );
      })}
    </div>
  );
}
