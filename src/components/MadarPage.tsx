"use client";

import Image from "next/image";
import Link from "next/link";
import { ProjectContact, ProjectHeader, WhatsAppButton } from "@/components/ProjectPage";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { madarMessage } from "@/lib/whatsapp";

const LOGO = "/images/madar/logo.png";

const copy = {
  ar: {
    kicker: "نظام تعليمي للمدارس في قطر",
    title: "جهاز لا يعرف إلا الدرس",
    lead: "«مدار» نظام تشغيل مقفل يحوّل جهاز الطالب إلى أداة درس: كتب تمارين يعتمدها المعلّم، ومنصة قطر للتعليم، ولا شيء سواهما. لا متصفح مفتوح، ولا متجر تطبيقات، ولا ألعاب.",
    cta: "اطلب اجتماعاً لمدرستك",
    see: "شاهد كيف يعمل",
    homeAlt: "الشاشة الرئيسية لنظام مدار: كتب التمارين، ومنصة قطر للتعليم، والواي فاي",
    shotNote: "لقطة من النظام أثناء تشغيله في محاكي حاسوب.",
    rolesTitle: "ماذا يتغيّر في المدرسة؟",
    roles: [
      { who: "لقيادة المدرسة", what: "يُستخدم الجهاز في الحصة لما اشتُري له، والقاعدة نفسها على كل الأجهزة." },
      { who: "للمعلّم", what: "تمارينه من ملفه هو، يراجعها ويعتمدها قبل أن تصل إلى أي طالب." },
      { who: "لفريق التقنية", what: "المنع هو الأصل: ما لم يُسمح به صراحةً لا يعمل. ولا قائمة مواقع محجوبة تلاحقها كل أسبوع." },
    ],
    stepsTitle: "من ملف المعلّم إلى شاشة الطالب",
    steps: [
      { t: "يرفع المعلّم ملف PDF", d: "يحوّل «مدار» التمارين إلى كتاب تفاعلي يعمل باللمس." },
      { t: "يراجع ويعتمد", d: "لا يُنشر أي تمرين قبل أن يراه المعلّم ويوافق عليه." },
      { t: "يُوقَّع الكتاب رقمياً", d: "أي تعديل بعد الاعتماد يُبطل التوقيع، فيرفض الجهاز فتح الكتاب." },
      { t: "يحلّ الطالب", d: "تعمل كتب التمارين بلا إنترنت، ويحفظ الجهاز ما أنجزه الطالب." },
    ],
    exerciseAlt: "تمرين صح أو خطأ في الكسور للصف الرابع داخل نظام مدار",
    exerciseNote: "تمرين في الكسور للصف الرابع كما يراه الطالب.",
    stageTitle: "أين وصل المشروع؟",
    stageLead: "نقولها بوضوح قبل الاجتماع، لأن قرار المدرسة يستحق ذلك.",
    doneTitle: "يعمل اليوم في المحاكاة",
    done: [
      "إقلاع النظام حتى واجهة اللمس على حاسوب محاكى.",
      "فتح كتب التمارين الموقّعة ورفض ما عُدّل منها.",
      "قبول عنوان المنصة المعتمدة ورفض بقية المواقع.",
    ],
    nextTitle: "الخطوات القادمة",
    next: [
      "التشغيل على أجهزة حقيقية.",
      "تجربة تسجيل الدخول إلى المنصة من داخل النظام.",
      "تجربة في فصل واحد مع مدرسة شريكة.",
    ],
    disclaimer: "«مدار» مشروع مستقل من GASMI Ai، وليس منتجاً رسمياً لوزارة التربية والتعليم والتعليم العالي ولا معتمداً منها.",
    cross: "تطبيق الطالب في «مدار» مكتوب بلغة برمجة عربية طُوّرت معه.",
    crossLink: "تعرّف على لغة حمد",
    contactTitle: "ابدأ بفصل واحد",
    contactBody: "في الاجتماع نعرض النظام، ونحدد الصف والمادة والأجهزة، ثم نتفق على نطاق التجربة وتكلفتها. إن كانت مدرستك تستخدم منصة أخرى، فاذكرها في رسالتك.",
    subject: "بخصوص مدار: طلب اجتماع",
  },
  en: {
    kicker: "An education system for schools in Qatar",
    title: "A device that only knows the lesson",
    lead: "Madar is a locked operating system that turns a student's device into a lesson tool: workbooks approved by the teacher, the Qatar Education platform, and nothing else. No open browser, no app store, no games.",
    cta: "Request a meeting for your school",
    see: "See how it works",
    homeAlt: "Madar home screen: workbooks, the Qatar Education platform and Wi-Fi",
    shotNote: "Captured from the system running in a PC emulator.",
    rolesTitle: "What changes at school?",
    roles: [
      { who: "For school leaders", what: "Devices are used in class for what they were bought for, with the same rule on every one." },
      { who: "For teachers", what: "Exercises come from their own file, reviewed and approved before any student sees them." },
      { who: "For IT teams", what: "Deny is the default: anything not explicitly allowed does not run. No blocklist to chase every week." },
    ],
    stepsTitle: "From the teacher's file to the student's screen",
    steps: [
      { t: "The teacher uploads a PDF", d: "Madar turns the exercises into an interactive, touch-ready workbook." },
      { t: "They review and approve", d: "No exercise is published until the teacher has seen and accepted it." },
      { t: "The workbook is signed", d: "Any change after approval breaks the signature, and the device refuses to open it." },
      { t: "The student solves it", d: "Workbooks run without internet, and the device keeps the student's progress." },
    ],
    exerciseAlt: "A grade 4 true-or-false fractions exercise in Madar",
    exerciseNote: "A grade 4 fractions exercise as the student sees it.",
    stageTitle: "Where the project stands",
    stageLead: "We say this before the meeting, because a school's decision deserves it.",
    doneTitle: "Working today, in emulation",
    done: [
      "Booting to the touch interface on an emulated PC.",
      "Opening signed workbooks and refusing altered ones.",
      "Accepting the approved platform address and refusing other sites.",
    ],
    nextTitle: "Next steps",
    next: [
      "Running on real devices.",
      "Testing platform sign-in from inside the system.",
      "A pilot in one classroom with a partner school.",
    ],
    disclaimer: "Madar is an independent GASMI Ai project. It is not an official product of, or approved by, the Ministry of Education and Higher Education.",
    cross: "Madar's student app is written in an Arabic programming language developed alongside it.",
    crossLink: "Meet the Hamad language",
    contactTitle: "Start with one classroom",
    contactBody: "In the meeting we show the system, choose the grade, subject and devices, then agree the scope and cost of a pilot. If your school uses a different platform, mention it in your message.",
    subject: "About Madar: meeting request",
  },
};

export default function MadarPage() {
  const { lang } = useLanguage();
  const c = copy[lang];
  return (
    <>
      <ProjectHeader logo={LOGO} name={{ ar: "مدار", en: "Madar" }} />
      <main>
        <section className="mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 lg:px-8">
          <p className="font-bold text-emerald-300">{c.kicker}</p>
          <h1 className="mt-3 max-w-4xl text-4xl leading-tight font-black text-balance text-white sm:text-6xl sm:leading-tight">
            {c.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{c.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <WhatsAppButton message={madarMessage(lang)} label={c.cta} />
            <a href="#how" className="font-bold text-slate-200 underline decoration-emerald-300/60 underline-offset-8 hover:text-white">
              {c.see}
            </a>
          </div>
          <figure className="mt-12">
            <Image
              src="/images/madar/home.png"
              width={1280}
              height={800}
              alt={c.homeAlt}
              preload
              sizes="(min-width: 1152px) 1088px, 100vw"
              className="h-auto w-full rounded-2xl border border-white/15"
            />
            <figcaption className="mt-3 text-sm text-slate-400">{c.shotNote}</figcaption>
          </figure>
        </section>

        <section className="border-t border-white/10 bg-midnight/60">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-black text-white">{c.rolesTitle}</h2>
            <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {c.roles.map((r) => (
                <div key={r.who} className="grid gap-1 py-5 md:grid-cols-[14rem_1fr] md:gap-8">
                  <dt className="font-heading text-lg font-extrabold text-emerald-300">{r.who}</dt>
                  <dd className="max-w-2xl leading-relaxed text-slate-200">{r.what}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-balance text-white">{c.stepsTitle}</h2>
          <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-center">
            <ol className="space-y-7">
              {c.steps.map((s, i) => (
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
            <figure>
              <Image
                src="/images/madar/exercise.png"
                width={1280}
                height={800}
                alt={c.exerciseAlt}
                sizes="(min-width: 1024px) 600px, 100vw"
                className="h-auto w-full rounded-2xl border border-white/15"
              />
              <figcaption className="mt-3 text-sm text-slate-400">{c.exerciseNote}</figcaption>
            </figure>
          </div>
        </section>

        <section className="border-t border-white/10 bg-midnight/60">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-black text-white">{c.stageTitle}</h2>
            <p className="mt-3 text-slate-300">{c.stageLead}</p>
            <div className="mt-8 grid gap-10 md:grid-cols-2">
              {[
                { title: c.doneTitle, items: c.done, icon: "fa-check text-emerald-300" },
                { title: c.nextTitle, items: c.next, icon: "fa-arrow-right rtl:rotate-180 text-metal-gold" },
              ].map((col) => (
                <div key={col.title}>
                  <h3 className="text-lg font-extrabold text-white">{col.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {col.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 leading-relaxed text-slate-200">
                        <i aria-hidden className={`fa-solid mt-1.5 text-sm ${col.icon}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-10 max-w-3xl text-sm leading-relaxed text-slate-400">{c.disclaimer}</p>
            <p className="mt-4 text-slate-300">
              {c.cross}{" "}
              <Link href="/hamad" className="font-bold text-emerald-300 underline underline-offset-4 hover:text-white">
                {c.crossLink}
              </Link>
            </p>
          </div>
        </section>
      </main>
      <ProjectContact title={c.contactTitle} body={c.contactBody} cta={c.cta} message={madarMessage(lang)} emailSubject={c.subject} />
    </>
  );
}
