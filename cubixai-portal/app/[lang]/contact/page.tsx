import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import ContactForm from "@/components/ContactForm";

export default function ContactPage({
  params,
}: {
  params: { lang: string };
}) {
  const lang = (isLocale(params.lang) ? params.lang : "zh") as Locale;
  const dict = getDictionary(lang);
  const c = dict.contact;

  const info = [
    { label: c.info.emailLabel, value: c.info.emailValue },
    { label: c.info.phoneLabel, value: c.info.phoneValue },
    { label: c.info.addressLabel, value: c.info.addressValue },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-600/20 blur-3xl" />
        <div className="container-page relative py-20 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {c.hero.title}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-300">
            {c.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Form + info */}
      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ContactForm dict={dict} />
          </div>
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-white">
              {c.info.title}
            </h2>
            <dl className="mt-6 space-y-6">
              {info.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-800 bg-slate-900/40 p-5"
                >
                  <dt className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-base text-white">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
