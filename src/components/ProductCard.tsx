"use client";

import Image from "next/image";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { crmProduct as p } from "@/data/product";
import { productMessage, whatsappLink } from "@/lib/whatsapp";

/** Featured ready-made product: preview, features, launch price and a direct WhatsApp order button. */
export default function ProductCard() {
  const { lang } = useLanguage();

  return (
    <article
      id="qatar-crm"
      className="glass-panel glass-navy mt-8 grid grid-cols-1 overflow-hidden rounded-3xl border-t-4! border-t-metal-gold! lg:grid-cols-2"
    >
      <div className="flex flex-col justify-center gap-4 bg-[radial-gradient(ellipse_at_center,rgba(200,169,110,0.16),transparent_70%)] p-5 sm:p-8">
        <figure>
          {/* Pre-optimized WebP: served as-is (no /_next/image transformation needed). */}
          {/* Light spreadsheet screenshot: dark mat + hairline frame + slight dim so it sits calmly on charcoal. */}
          <div className="rounded-xl border border-white/10 bg-ink p-2 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.9)]">
            <Image
              src={p.image.src}
              alt={p.image.alt[lang]}
              width={p.image.width}
              height={p.image.height}
              unoptimized
              className="h-auto w-full rounded-lg brightness-[0.92]"
            />
          </div>
          <figcaption className="mt-3 text-center text-xs text-slate-400">{p.previewNote[lang]}</figcaption>
        </figure>
      </div>

      <div className="flex flex-col p-7 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center gap-2.5">
          <span className="rounded-full bg-metal-gold px-3 py-1 text-xs font-extrabold text-midnight">
            {p.badge[lang]}
          </span>
          <span className="tech-mono rounded-full border border-metal-gold/30 bg-metal-gold/10 px-3 py-1 text-[0.6875rem] text-metal-gold">
            {p.code}
          </span>
        </div>

        <h3 className="font-heading text-2xl leading-snug font-extrabold text-white sm:text-3xl">{p.title[lang]}</h3>
        <p dir="ltr" lang="en" className="mt-2 text-sm font-semibold text-metal-gold rtl:text-right">
          {p.name}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-slate-300">{p.description[lang]}</p>

        <ul className="mt-6 mb-7 space-y-2.5">
          {p.features.map((f) => (
            <li key={f.en} className="flex items-start gap-2.5 text-sm text-slate-200">
              <i aria-hidden className="fa-solid fa-circle-check mt-0.5 text-metal-gold" />
              <span>{f[lang]}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto border-t border-metal-gold/20 pt-6">
          <p className="text-xs font-bold text-metal-gold">{p.priceLabel[lang]}</p>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-heading text-4xl font-black text-white">{p.price[lang]}</span>
            <span className="text-base text-slate-400">
              <span className="sr-only">{p.regularLabel[lang]}: </span>
              <s>{p.regularPrice[lang]}</s>
            </span>
          </p>
          <p className="mt-1 text-sm text-slate-300">{p.priceNote[lang]}</p>
          <p className="mt-1.5 text-xs text-slate-400">{p.refundNote[lang]}</p>

          <a
            href={whatsappLink(productMessage(p.name, p.price, lang))}
            target="_blank"
            rel="noopener noreferrer"
            className="font-heading mt-5 flex items-center justify-center gap-2.5 rounded-xl bg-metal-gold px-4 py-3.5 text-base font-extrabold text-midnight transition-all duration-300 hover:bg-[#ffc75f] hover:shadow-[0_10px_28px_-10px_rgba(200,169,110,0.7)]"
          >
            <i aria-hidden className="fa-brands fa-whatsapp text-xl" />
            <span>{p.cta[lang]}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
