import Link from "next/link";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default function ProductsPage({
  params,
}: {
  params: { lang: string };
}) {
  const lang = (isLocale(params.lang) ? params.lang : "zh") as Locale;
  const dict = getDictionary(lang);
  const p = dict.products;
  const base = `/${lang}`;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-600/20 blur-3xl" />
        <div className="container-page relative py-24 text-center">
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {p.hero.title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            {p.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="section">
        <div className="container-page space-y-8">
          {p.items.map((item, i) => (
            <div
              key={item.name}
              className="grid gap-8 rounded-3xl border border-slate-800 bg-slate-900/40 p-8 md:grid-cols-2 md:items-center md:p-12"
            >
              <div className={i % 2 === 1 ? "md:order-2" : undefined}>
                <p className="eyebrow">{item.tagline}</p>
                <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                  {item.name}
                </h2>
                <p className="mt-4 text-slate-400">{item.desc}</p>
                <ul className="mt-6 space-y-3">
                  {item.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-3 text-sm text-slate-300"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5 flex-none text-brand-400"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m5 12 4 4L19 7" />
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={
                  "relative aspect-video overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-brand-600/20 to-slate-950 " +
                  (i % 2 === 1 ? "md:order-1" : "")
                }
              >
                <div className="absolute inset-0 bg-grid opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white/80">
                    {item.name}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section pt-0">
        <div className="container-page">
          <div className="rounded-3xl border border-brand-500/30 bg-gradient-to-br from-brand-600/20 to-slate-900 px-8 py-14 text-center">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              {p.cta.title}
            </h2>
            <div className="mt-8">
              <Link href={`${base}/contact`} className="btn-primary">
                {p.cta.button}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
