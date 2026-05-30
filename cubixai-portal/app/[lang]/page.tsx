import Link from "next/link";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Icon } from "@/components/Icons";

export default function HomePage({ params }: { params: { lang: string } }) {
  const lang = (isLocale(params.lang) ? params.lang : "zh") as Locale;
  const dict = getDictionary(lang);
  const h = dict.home;
  const base = `/${lang}`;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute left-1/2 top-0 -z-0 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-brand-600/20 blur-3xl" />
        <div className="container-page relative py-24 sm:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1.5 text-xs font-semibold text-brand-300">
              {h.hero.badge}
            </span>
            <h1 className="mt-6 animate-fade-up text-4xl font-bold tracking-tight text-white sm:text-6xl">
              {h.hero.title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
              {h.hero.subtitle}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href={`${base}/contact`} className="btn-primary">
                {h.hero.primaryCta}
              </Link>
              <Link href={`${base}/contact`} className="btn-secondary">
                {h.hero.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / stats */}
      <section className="border-y border-slate-800 bg-slate-900/30">
        <div className="container-page py-14">
          <p className="text-center text-sm font-medium uppercase tracking-widest text-slate-500">
            {h.trust.title}
          </p>
          <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {h.trust.stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold text-white sm:text-4xl">
                  {s.value}
                </div>
                <div className="mt-2 text-sm text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">{dict.nav.products}</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              {h.features.title}
            </h2>
            <p className="mt-4 text-slate-400">{h.features.subtitle}</p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {h.features.items.map((item) => (
              <div key={item.title} className="card">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400">
                  <Icon name={item.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="section bg-slate-900/30">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              {h.solutions.title}
            </h2>
            <p className="mt-4 text-slate-400">{h.solutions.subtitle}</p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {h.solutions.items.map((item) => (
              <div
                key={item.title}
                className="card group relative overflow-hidden"
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-500/10 transition group-hover:bg-brand-500/20" />
                <h3 className="relative text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="relative mt-3 text-sm text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              {h.how.title}
            </h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {h.how.steps.map((step) => (
              <div key={step.step} className="relative">
                <div className="text-5xl font-bold text-brand-500/30">
                  {step.step}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl border border-brand-500/30 bg-gradient-to-br from-brand-600/20 via-slate-900 to-slate-900 px-8 py-16 text-center sm:px-16">
            <div className="absolute inset-0 bg-grid opacity-40" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                {h.cta.title}
              </h2>
              <p className="mt-4 text-slate-300">{h.cta.subtitle}</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href={`${base}/contact`} className="btn-primary">
                  {h.cta.primary}
                </Link>
                <Link href={`${base}/contact`} className="btn-secondary">
                  {h.cta.secondary}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
