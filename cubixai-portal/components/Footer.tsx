import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LogoMark } from "./Icons";

export default function Footer({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary;
}) {
  const base = `/${lang}`;
  const f = dict.footer;

  const columns = [
    {
      title: f.product,
      links: [
        { label: f.links.assistant, href: `${base}/products` },
        { label: f.links.flow, href: `${base}/products` },
        { label: f.links.api, href: `${base}/products` },
      ],
    },
    {
      title: f.company,
      links: [
        { label: f.links.about, href: `${base}/about` },
        { label: f.links.contact, href: `${base}/contact` },
        { label: f.links.careers, href: `${base}/about` },
      ],
    },
    {
      title: f.resources,
      links: [
        { label: f.links.docs, href: base },
        { label: f.links.blog, href: base },
        { label: f.links.status, href: base },
      ],
    },
  ];

  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href={base} className="flex items-center gap-2 font-bold text-white">
              <LogoMark className="h-7 w-7 text-brand-400" />
              <span className="text-lg">CubixAI</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-slate-400">{f.tagline}</p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-white">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l, i) => (
                  <li key={`${l.label}-${i}`}>
                    <Link
                      href={l.href}
                      className="text-sm text-slate-400 transition hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 text-sm text-slate-500">
          © {new Date().getFullYear()} CubixAI. {f.rights}
        </div>
      </div>
    </footer>
  );
}
