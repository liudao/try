import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default function AboutPage({ params }: { params: { lang: string } }) {
  const lang = (isLocale(params.lang) ? params.lang : "zh") as Locale;
  const dict = getDictionary(lang);
  const a = dict.about;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-brand-600/20 blur-3xl" />
        <div className="container-page relative py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {a.hero.title}
            </h1>
            <p className="mt-6 text-lg text-slate-300">{a.hero.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section">
        <div className="container-page grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow">{a.mission.title}</p>
            <p className="mt-4 text-2xl font-semibold leading-relaxed text-white">
              {a.mission.desc}
            </p>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-brand-600/20 to-slate-900">
            <div className="absolute inset-0 bg-grid opacity-40" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-float text-8xl font-bold text-brand-400/30">
                AI
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-slate-900/30">
        <div className="container-page">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            {a.values.title}
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {a.values.items.map((v, i) => (
              <div key={v.title} className="card flex gap-5">
                <div className="text-2xl font-bold text-brand-500/40">
                  0{i + 1}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container-page max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            {a.team.title}
          </h2>
          <p className="mt-6 text-lg text-slate-400">{a.team.desc}</p>
        </div>
      </section>
    </>
  );
}
