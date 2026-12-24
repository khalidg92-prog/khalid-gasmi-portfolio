"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import CrmDemoVideo from "@/components/CrmDemoVideo";
import CrmPackages from "@/components/CrmPackages";
import CustomCrmCard from "@/components/CustomCrmCard";
import ProductCard from "@/components/ProductCard";
import TiltCard from "@/components/TiltCard";
import { howItWorks, services } from "@/data/services";
import { serviceMessage, whatsappLink } from "@/lib/whatsapp";

export default function Services() {
  const { t, lang } = useLanguage();

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-metal-gold/15 bg-midnight py-20"
    >
      {/* Soft gold/navy ambience */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(240,176,62,0.10),transparent_45%),radial-gradient(circle_at_85%_100%,rgba(240,176,62,0.07),transparent_45%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="tech-mono mb-2 block text-xs font-semibold tracking-widest text-metal-gold uppercase">
            {"// SERVICES_FOR_CLIENTS"}
          </span>
          <h2 className="text-3xl font-black text-white sm:text-4xl">{t.servicesHeading}</h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">{t.servicesSub}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((s) => (
            <TiltCard
              key={s.id}
              as="article"
              glow="gold"
              maxTilt={4}
              className="glass-panel glass-navy hover-lift gold-hover flex h-full flex-col rounded-3xl border-t-4! border-t-metal-gold! p-7 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between gap-3">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-metal-gold/35 bg-metal-gold/12 text-2xl text-metal-gold">
                  <i aria-hidden className={s.icon} />
                </div>
                <span className="tech-mono rounded-full border border-metal-gold/30 bg-metal-gold/10 px-3 py-1 text-[0.6875rem] text-metal-gold">
                  {s.code}
                </span>
              </div>

              <h3 className="font-heading mb-3 text-xl leading-snug font-extrabold text-white sm:text-2xl">
                {s.title[lang]}
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">{s.description[lang]}</p>

              <ul className="mt-6 mb-8 space-y-2.5">
                {s.deliverables.map((d) => (
                  <li key={d.en} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <i aria-hidden className="fa-solid fa-circle-check mt-0.5 text-metal-gold" />
                    <span>{d[lang]}</span>
                  </li>
                ))}
              </ul>

              <a
                href={whatsappLink(serviceMessage(s.waName, lang))}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cta font-heading mt-auto flex items-center justify-center gap-2.5 rounded-xl border border-metal-gold/45 bg-metal-gold/10 px-4 py-3 text-sm font-extrabold text-metal-gold transition-all duration-300 hover:bg-metal-gold hover:text-midnight hover:shadow-[0_10px_28px_-10px_rgba(240,176,62,0.7)]"
              >
                <i aria-hidden className="fa-brands fa-whatsapp text-lg" />
                <span>{t.serviceCta}</span>
                <i
                  aria-hidden
                  className="fa-solid fa-arrow-right text-xs transition-transform duration-300 group-hover/cta:translate-x-1 rtl:rotate-180 rtl:group-hover/cta:-translate-x-1"
                />
              </a>
            </TiltCard>
          ))}
        </div>

        <CustomCrmCard />
        <CrmDemoVideo />
        <CrmPackages />
        <ProductCard />

        {/* How It Works */}
        <div id="how-it-works" className="mt-16">
          <h3 className="font-heading mb-8 text-center text-2xl font-black text-white sm:text-3xl">
            {t.howHeading}
          </h3>
          <ol className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {howItWorks.map((step, i) => (
              <li
                key={step.title.en}
                className="glass-panel glass-navy hover-lift gold-hover relative flex items-start gap-4 rounded-2xl p-5 sm:p-6"
              >
                <div className="relative shrink-0">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-linear-to-br from-metal-gold to-[#c98a1c] text-lg text-midnight shadow-[0_8px_20px_-8px_rgba(240,176,62,0.7)]">
                    <i aria-hidden className={step.icon} />
                  </div>
                  <span className="tech-mono absolute -end-2 -top-2 flex size-6 items-center justify-center rounded-full border border-metal-gold/60 bg-midnight text-[0.625rem] font-bold text-metal-gold">
                    {i + 1}
                  </span>
                </div>
                <div className="min-w-0">
                  <h4 className="font-heading text-base font-extrabold text-white sm:text-lg">{step.title[lang]}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">{step.description[lang]}</p>
                </div>
                {i < howItWorks.length - 1 && (
                  // Wrapper owns visibility: Font Awesome's own display rule would override `hidden` on the <i>.
                  <span
                    aria-hidden
                    className="absolute top-1/2 -end-[1.05rem] z-10 hidden -translate-y-1/2 text-metal-gold/70 md:block"
                  >
                    <i className="fa-solid fa-chevron-right rtl:rotate-180" />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
