"use client";

import Link from "next/link";
import { ProjectContact, ProjectHeader, WhatsAppButton } from "@/components/ProjectPage";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { hamadMessage } from "@/lib/whatsapp";

const LOGO = "/images/hamad/logo.png";

const KEYWORDS = new Set(["دالة", "ثابت", "أعد", "نجاح", "خطأ", "نتيجة", "نص"]);

/** Colours one line of Hamad. Strings are isolated so a Latin URL keeps its own quotes and order. */
function highlight(line: string) {
  return line.split(/("[^"]*"|@?[\p{L}_]+)/u).map((part, i) => {
    if (part.startsWith('"')) {
      return (
        <bdi key={i} dir={/\p{Script=Arabic}/u.test(part) ? "rtl" : "ltr"} className="text-amber-200">
          {part}
        </bdi>
      );
    }
    let tone = "";
    if (part.startsWith("@")) tone = "font-bold text-metal-gold";
    else if (KEYWORDS.has(part)) tone = "font-bold text-emerald-300";
    return tone ? (
      <span key={i} className={tone}>
        {part}
      </span>
    ) : (
      part
    );
  });
}

/** Hamad source is Arabic, so it stays right-to-left on the English page too. */
function Code({ lines, mark, label }: { lines: string[]; mark?: number; label: string }) {
  return (
    <pre
      dir="rtl"
      lang="ar"
      aria-label={label}
      className="py-5 whitespace-pre-wrap text-start text-base leading-loose text-slate-100 sm:text-lg sm:leading-loose"
      style={{ fontFamily: "var(--font-arabic)" }}
    >
      {lines.map((line, i) => (
        <span key={i} dir="rtl" className={`block px-5 wrap-break-word ${i === mark ? "bg-red-500/20" : ""}`}>
          {highlight(line)}
        </span>
      ))}
    </pre>
  );
}

const FORBIDDEN = [
  "@معزول",
  "دالة البداية() -> نتيجة<نجاح، خطأ> {",
  '    شاشة.اطبع("جارٍ تحميل الأسئلة...");',
  '    ثابت اتصال = شبكة.اتصل("http://example.com/answers", 80);',
  "    أعد نجاح;",
  "}",
];

const HELLO = [
  "@معزول",
  "دالة البداية() -> نتيجة<نجاح، خطأ> {",
  '    ثابت رسالة: نص = "مرحباً من لغة حمد ونظام مدار التعليمي";',
  "    شاشة.اطبع(رسالة);",
  "    أعد نجاح;",
  "}",
];

const MODULES = [
  { name: "شاشة", ar: "الكتابة والرسم", en: "Text and drawing" },
  { name: "لمس", ar: "لمسات المستخدم", en: "Touch input" },
  { name: "صوت", ar: "النغمات", en: "Tones" },
  { name: "منهج", ar: "قراءة المنهج الموقّع", en: "Reading signed curriculum" },
];

const copy = {
  ar: {
    kicker: "لغة برمجة عربية النحو للأنظمة",
    title: "برنامج يطلب الشبكة، فيرفضه المترجم",
    lead: "«حمد» لغة تُكتب بكلمات عربية وتُترجم إلى C. الأمان فيها جزء من اللغة: دالة موسومة بـ «@معزول» لا تلمس الشبكة ولا الملفات، وإن حاولت توقفت الترجمة برسالة عربية تشير إلى السطر نفسه.",
    cta: "راسلني بخصوص «حمد»",
    see: "أول برنامج",
    codeLabel: "برنامج بلغة حمد يحاول فتح اتصال شبكة",
    errorTitle: "رد المترجم",
    errorNote: "",
    helloTitle: "أول برنامج بلغة «حمد»",
    helloBody: "دالة بداية، ونص ثابت، وسطر يُطبع على الشاشة. تُعلن الدالة أنها تعيد نجاحاً أو خطأ، فلا يضيع الخطأ في صمت.",
    helloLabel: "برنامج الترحيب بلغة حمد",
    outTitle: "الناتج",
    modulesTitle: "أربع نوافذ فقط على العالم الخارجي",
    modulesBody: "كل ما يراه التطبيق خارج نفسه يمر من هنا. ما ليس في القائمة ممنوع، ولا يحتاج إلى قاعدة تمنعه.",
    pathTitle: "ماذا يحدث عند الترجمة؟",
    path: [
      { t: "فحص الأمان", d: "يسبق فحص الأنواع وتوليد أي كود." },
      { t: "فحص الأنواع", d: "لا تحويلات ضمنية بين العدد والنص." },
      { t: "توليد C99", d: "كود يترجمه gcc أو ما يماثله." },
    ],
    stageTitle: "الإصدار 0.1",
    stage: [
      "المترجم يعمل، وللغة مواصفة مكتوبة بقواعدها النحوية.",
      "كتاب تعليمي بالعربية (145 صفحة) والإنجليزية (125 صفحة)، وفيه 206 أمثلة تُفحص بالمترجم نفسه.",
      "اللغة صغيرة عمداً: بلا أعداد كسرية ولا مؤشرات في هذا الإصدار.",
      "لم يُنشر الكود المصدري للعموم بعد. للاطلاع على الكتاب والمواصفة، راسلني.",
    ],
    cross: "طُوّرت «حمد» لكتابة تطبيقات نظام تعليمي مقفل للمدارس.",
    crossLink: "تعرّف على مدار",
    contactTitle: "للمطورين والجامعات ومراكز البحث",
    contactBody: "إن كنت تعمل على المترجمات أو أمن الأنظمة أو تعليم البرمجة بالعربية، فاكتب لي بما يهمك: قراءة المواصفة، أو تجربة اللغة، أو تعاون بحثي.",
    subject: "بخصوص حمد",
  },
  en: {
    kicker: "An Arabic-syntax systems programming language",
    title: "The program asks for the network. The compiler says no.",
    lead: "Hamad is written with Arabic keywords and compiles to C. Safety is part of the language: a function marked \u2067@معزول\u2069 (isolated) cannot touch the network or files. If it tries, compilation stops with an Arabic message pointing at the exact line.",
    cta: "Message me about Hamad",
    see: "A first program",
    codeLabel: "A Hamad program that tries to open a network connection",
    errorTitle: "The compiler's reply",
    errorNote:
      "In English: Security error E401. Isolation violation: the function «البداية» is marked \u2067@معزول\u2069 and may not call «شبكة.اتصل». The program was rejected before any C code was generated.",
    helloTitle: "A first program in Hamad",
    helloBody: "An entry function, a constant string and one line printed to the screen. The function declares that it returns success or an error, so failures are never silent.",
    helloLabel: "Hello program in Hamad",
    outTitle: "Output",
    modulesTitle: "Only four doors to the outside world",
    modulesBody: "Everything an app can reach beyond itself goes through these. Whatever is not on the list is denied, with no rule needed to block it.",
    pathTitle: "What happens when you compile?",
    path: [
      { t: "Safety check", d: "Runs before type checking and before any code is generated." },
      { t: "Type check", d: "No implicit conversion between numbers and text." },
      { t: "C99 output", d: "Code that gcc or a similar compiler can build." },
    ],
    stageTitle: "Version 0.1",
    stage: [
      "The compiler works, and the language has a written specification with its grammar.",
      "A textbook in Arabic (145 pages) and English (125 pages), with 206 examples checked by the compiler itself.",
      "Small on purpose: no fractional numbers and no pointers in this version.",
      "The source code is not public yet. To see the book and the specification, message me.",
    ],
    cross: "Hamad was developed to write apps for a locked education system for schools.",
    crossLink: "Meet Madar",
    contactTitle: "For developers, universities and research centres",
    contactBody: "If you work on compilers, systems security or teaching programming in Arabic, tell me what interests you: reading the specification, trying the language, or a research collaboration.",
    subject: "About Hamad",
  },
};

export default function HamadPage() {
  const { lang } = useLanguage();
  const c = copy[lang];
  return (
    <>
      <ProjectHeader logo={LOGO} name={{ ar: "لغة حمد البرمجية", en: "Hamad" }} />
      <main>
        <section className="mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 lg:px-8">
          <p className="font-bold text-emerald-300">{c.kicker}</p>
          <h1 className="mt-3 max-w-4xl text-4xl leading-tight font-black text-balance text-white sm:text-5xl sm:leading-tight">
            {c.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{c.lead}</p>

          <div className="mt-10 overflow-hidden rounded-2xl border border-white/15 bg-[#0c1322]">
            <Code lines={FORBIDDEN} mark={3} label={c.codeLabel} />
            <div className="border-t border-red-400/40 bg-red-500/10 px-5 py-5">
              <p className="text-sm font-bold text-red-300">{c.errorTitle}</p>
              <div dir="rtl" lang="ar" className="mt-2 space-y-1 leading-loose text-slate-100" style={{ fontFamily: "var(--font-arabic)" }}>
                <p className="font-bold">
                  خطأ أمني <bdi className="tech-mono text-red-300">[E401]</bdi>
                </p>
                <p>انتهاك عزل: الدالة «البداية» موسومة بـ @معزول ولا يجوز لها استدعاء «شبكة.اتصل».</p>
                <p className="text-slate-300">ملاحظة: رُفض البرنامج قبل توليد أي كود C.</p>
              </div>
              {c.errorNote && <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">{c.errorNote}</p>}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <WhatsAppButton message={hamadMessage(lang)} label={c.cta} />
            <a href="#hello" className="font-bold text-slate-200 underline decoration-emerald-300/60 underline-offset-8 hover:text-white">
              {c.see}
            </a>
          </div>
        </section>

        <section id="hello" className="border-t border-white/10 bg-midnight/60">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:px-8">
            <div>
              <h2 className="text-3xl font-black text-white">{c.helloTitle}</h2>
              <p className="mt-4 leading-relaxed text-slate-300">{c.helloBody}</p>
            </div>
            <div className="min-w-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0c1322]">
              <Code lines={HELLO} label={c.helloLabel} />
              <div className="border-t border-white/10 bg-black/30 px-5 py-4">
                <p className="text-sm text-slate-400">{c.outTitle}</p>
                <p dir="rtl" lang="ar" className="mt-1 text-slate-100" style={{ fontFamily: "var(--font-arabic)" }}>
                  مرحباً من لغة حمد ونظام مدار التعليمي
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-14 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-2xl font-black text-white sm:text-3xl">{c.modulesTitle}</h2>
            <p className="mt-4 leading-relaxed text-slate-300">{c.modulesBody}</p>
            <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {MODULES.map((m) => (
                <div key={m.name} className="flex items-baseline gap-6 py-3.5">
                  <dt lang="ar" className="w-16 shrink-0 text-lg font-bold text-emerald-300" style={{ fontFamily: "var(--font-arabic)" }}>
                    {m.name}
                  </dt>
                  <dd className="text-slate-200">{m[lang]}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-2xl font-black text-white sm:text-3xl">{c.pathTitle}</h2>
            <ol className="mt-6 space-y-6">
              {c.path.map((s, i) => (
                <li key={s.t} className="flex gap-4">
                  <span className="tech-mono flex size-9 shrink-0 items-center justify-center rounded-full border border-emerald-300/60 font-bold text-emerald-300">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-white">{s.t}</h3>
                    <p className="mt-1 leading-relaxed text-slate-300">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-white/10 bg-midnight/60">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-black text-white">{c.stageTitle}</h2>
            <ul className="mt-6 max-w-3xl list-disc space-y-3 ps-5 leading-relaxed text-slate-200 marker:text-emerald-300">
              {c.stage.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="mt-8 text-slate-300">
              {c.cross}{" "}
              <Link href="/madar" className="font-bold text-emerald-300 underline underline-offset-4 hover:text-white">
                {c.crossLink}
              </Link>
            </p>
          </div>
        </section>
      </main>
      <ProjectContact title={c.contactTitle} body={c.contactBody} cta={c.cta} message={hamadMessage(lang)} emailSubject={c.subject} />
    </>
  );
}
