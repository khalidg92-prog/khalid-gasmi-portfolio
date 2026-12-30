import type { Lang } from "@/lib/types";

/** Interface strings for both languages. Section-specific content lives in its own data file. */
const ar = {
  subBrand: "خاليد كاسمي • الدوحة، قطر",
  toggleBtn: "EN",
  toggleAria: "Switch to English",
  menuAria: "القائمة",
  navAbout: "نبذة هندسية",
  navSkills: "المهارات والمسارات",
  navProjects: "الاختراعات والدراسات",
  navBackground: "المؤهلات والتطوع",
  navContact: "تواصل مباشر",
  navServices: "الخدمات",
  servicesHeading: "الخدمات",
  servicesSub: "حلول ذكاء اصطناعي وبرمجيات تحوّل الزوار إلى عملاء، مصممة لنشاطك التجاري في قطر والخليج.",
  serviceCta: "اطلب هذه الخدمة عبر واتساب",
  howHeading: "كيف نبدأ",
  fabLabel: "واتساب",
  fabAria: "تواصل عبر واتساب على الرقم +974 51509966",
  heroIndexHeading: "فهرس سريع لأبرز الأنظمة",
  pillarsHeading: "مساران هندسيان متكاملان",
  projectsUnit: "مشاريع",

  heroBadgeLocation: "الدوحة، قطر",
  heroBadgeRole: "مختبر البحث والتطوير والأنظمة الذكية",
  heroSubtitle: "مخترع ومهندس أنظمة مدمجة ومعماري برمجيات الذكاء الاصطناعي المتكاملة في قطر",
  heroBio:
    "أجمع بين هندسة العتاد الصلب وأنظمة الاستشعار الفيزيائية المبتكرة (Hardware & Embedded IoT) وبين تطوير المنصات السحابية وتطبيقات الجوال ووكلاء الذكاء الاصطناعي المستقلين (Full-Stack AI Architecture) لبناء حلول عملية عالية الاعتمادية.",
  ctaExplore: "استكشف الاختراعات والدراسات",
  ctaContact: "تواصل معي",
  stat1: "اختراعات عتاد وأنظمة استشعار",
  stat2: "ابتكارات، منصات، ودراسات R&D",
  stat3: "أبحاث ودراسات مستقبلية — قطر",
  cardTrack1Title: "المسار الأول: الاختراعات والأنظمة المدمجة",
  cardTrack1Desc:
    "الاستشعار الحراري الكمي، أنظمة السلامة بالموجات فوق الصوتية، واتصالات الطوارئ الهجينة خارج الشبكة (LoRa).",
  cardTrack2Title: "المسار الثاني: هندسة البرمجيات ووكلاء AI",
  cardTrack2Desc:
    "تشخيص السيارات الذكي OBD-II، منظومات العقارات والتجارة الإلكترونية (Next.js / Flutter)، وأتمتة وكلاء الذكاء الاصطناعي.",

  skillsHeading: "مصفوفة المهارات والتخصصات الهندسية",
  skillsSub:
    "تكامل هندسي يجمع بين تصميم الدوائر الإلكترونية والمستشعرات الفيزيائية وبين تطوير المنصات السحابية وأنظمة الذكاء الاصطناعي.",

  projectsHeading: "الاختراعات السابقة، المنصات، والدراسات المستقبلية",
  projectsSub: "اضغط على أي بطاقة لاستعراض ورقة المواصفات الهندسية والبنية المعمارية والتقنية الكاملة.",
  filterAll: "الكل",
  filterHardware: "الاختراعات والعتاد",
  filterSoftware: "البرمجيات ووكلاء AI",
  filterFuture: "الدراسات المستقبلية",
  filterAria: "تصفية المشاريع حسب المسار",
  liveBadge: "منشور مباشرة",
  playLiveBadge: "منشور على Google Play",
  playBadgeTop: "متوفر على",
  playBadgeAria: "حمّل التطبيق من Google Play",

  timelineHeading: "مسار التطور الهندسي والابتكار",
  timelineSub:
    "رحلة متواصلة من تجارب الإلكترونيات التناظرية والنماذج المادية إلى هندسة الذكاء الاصطناعي وأبحاث الاستشعار المتقدمة.",

  backgroundHeading: "المؤهلات واللغات والعمل التطوعي",
  backgroundSub:
    "الخلفية الأكاديمية، واللغات التي أعمل بها، والمشاركة في تأمين الفعاليات الكبرى والعمل الإنساني في قطر.",
  eduHeading: "المؤهلات العلمية والأكاديمية",
  langHeading: "اللغات",
  volHeading: "العمل التطوعي وتأمين الفعاليات الكبرى",

  viewDetails: "عرض ورقة المواصفات",
  modalArchTitle: "البنية الهندسية والتقنية",
  modalHighlightsTitle: "أبرز المزايا والقدرات",
  modalStackTitle: "التقنيات والمكونات المستخدمة",
  modalScreenshotTitle: "لقطة من المنصة",
  modalScreensTitle: "لقطات من التطبيق على Google Play",
  modalLive: "زيارة المنصة المباشرة",
  projectPage: "افتح صفحة المشروع",
  modalCta: "اطلب عرضاً أو ناقش البحث",
  modalClose: "إغلاق",

  contactHeading: "تواصل مباشر وسريع",
  contactSub:
    "متاح للتعاون في مشاريع الابتكار الهندسي، تطوير الأنظمة الذكية، والاستشارات التقنية في قطر والمنطقة.",
  labelEmail: "البريد الإلكتروني",
  labelPhone1: "واتساب والاتصال المباشر",
  btnCopy: "نسخ",
  copiedToast: "تم النسخ بنجاح:",
  composerHeading: "منشئ الرسائل الفوري",
  formNameLabel: "الاسم الكامل / الجهة",
  formNamePlaceholder: "مثال: م. أحمد المنصوري",
  formTopicLabel: "مجال التعاون",
  formTopics: [
    "تطوير منصة برمجية أو تطبيق ذكي",
    "بناء وكلاء ذكاء اصطناعي وأتمتة (AI Agents)",
    "تصميم نموذج أولي أو ابتكار إلكتروني (Hardware / IoT)",
    "تعاون بحثي في الدراسات المستقبلية أو استشارة هندسية",
  ],
  formMsgLabel: "تفاصيل الرسالة",
  formMsgPlaceholder: "اشرح باختصار فكرة مشروعك أو متطلباتك الهندسية...",
  btnSendWhatsApp: "إرسال عبر واتساب",
  btnSendEmail: "إرسال عبر البريد الإلكتروني",
  validationToast: "يرجى إدخال الاسم وتفاصيل الرسالة أولاً.",
  dispatchWaToast: "جاري فتح محادثة واتساب مع الرسالة الجاهزة...",
  dispatchEmailToast: "جاري فتح تطبيق البريد الإلكتروني...",
  footerRights: "— جميع الحقوق محفوظة © 2026",
  qrCardLink: "بطاقة QR للمعرض",
  qrCardSub: "امسح أو حمّل رمز QR حقيقي (PNG / SVG)",
};

export type UIStrings = typeof ar;

const en: UIStrings = {
  subBrand: "KHALID GASMI • Doha, Qatar",
  toggleBtn: "عربي",
  toggleAria: "التبديل إلى العربية",
  menuAria: "Menu",
  navAbout: "About",
  navSkills: "Skills & Tracks",
  navProjects: "Inventions & Studies",
  navBackground: "Background",
  navContact: "Contact",
  navServices: "Services",
  servicesHeading: "Services",
  servicesSub: "AI and software solutions that turn visitors into customers, built for businesses in Qatar and the GCC.",
  serviceCta: "Request this service on WhatsApp",
  howHeading: "How It Works",
  fabLabel: "WhatsApp",
  fabAria: "Chat on WhatsApp at +974 51509966",
  heroIndexHeading: "Quick Index — Key Systems",
  pillarsHeading: "Two Integrated Engineering Tracks",
  projectsUnit: "projects",

  heroBadgeLocation: "Doha, Qatar",
  heroBadgeRole: "R&D Lab & Intelligent Systems Architecture",
  heroSubtitle: "Inventor, Embedded Systems Engineer, & Full-Stack AI Architect based in Qatar",
  heroBio:
    "Bridging physical hardware innovation and advanced sensing systems (Hardware & Embedded IoT) with scalable cloud platforms, mobile ecosystems, and autonomous AI agents (Full-Stack AI Architecture).",
  ctaExplore: "Explore Inventions & Studies",
  ctaContact: "Get in Touch",
  stat1: "Hardware & Sensing Inventions",
  stat2: "Inventions, Systems & R&D Studies",
  stat3: "2026–2030 Frontier R&D — Qatar",
  cardTrack1Title: "Track 01: Hardware & Embedded Inventions",
  cardTrack1Desc:
    "Quantum thermal acoustic sensing, ultrasonic motorcycle safety wearables, and hybrid off-grid LoRa emergency comms.",
  cardTrack2Title: "Track 02: Full-Stack Software & AI Agents",
  cardTrack2Desc:
    "OBD-II predictive vehicle diagnostics, real estate & e-commerce ecosystems (Next.js / Flutter), and AI workflow automation.",

  skillsHeading: "Skills & Engineering Domains Matrix",
  skillsSub:
    "End-to-end engineering spanning physical sensor circuitry, embedded microcontrollers, cloud architectures, and autonomous AI agents.",

  projectsHeading: "Past Inventions, Deployed Systems & Future Studies",
  projectsSub:
    "Select any card to inspect its complete engineering datasheet, architecture, and hardware/software stack.",
  filterAll: "All",
  filterHardware: "Past Inventions & Hardware",
  filterSoftware: "Software & AI Systems",
  filterFuture: "Future R&D & Studies",
  filterAria: "Filter projects by track",
  liveBadge: "Live",
  playLiveBadge: "Live on Google Play",
  playBadgeTop: "Available on",
  playBadgeAria: "Get the app on Google Play",

  timelineHeading: "R&D Evolution & Engineering Timeline",
  timelineSub:
    "A continuous progression from analog RF electronics and physical prototypes to AI engineering and frontier sensing studies.",

  backgroundHeading: "Education, Languages & Volunteering",
  backgroundSub:
    "Academic foundation, working languages, and service in major-event security and humanitarian work in Qatar.",
  eduHeading: "Education & Academic Background",
  langHeading: "Languages",
  volHeading: "Volunteering & Major Events",

  viewDetails: "Open Technical Datasheet",
  modalArchTitle: "System Architecture & Engineering",
  modalHighlightsTitle: "Key Capabilities & Highlights",
  modalStackTitle: "Hardware, Software & Research Stack",
  modalScreenshotTitle: "Platform Screenshot",
  modalScreensTitle: "App Screenshots from Google Play",
  modalLive: "Open Live Platform",
  projectPage: "Open project page",
  modalCta: "Discuss This System / Study",
  modalClose: "Close",

  contactHeading: "Direct Quick-Connect",
  contactSub:
    "Available for hardware R&D collaborations, enterprise AI/software architecture, and technical consulting in Qatar and the GCC.",
  labelEmail: "Direct Email",
  labelPhone1: "WhatsApp & Direct Line",
  btnCopy: "Copy",
  copiedToast: "Copied to clipboard:",
  composerHeading: "Live Bilingual Message Composer",
  formNameLabel: "Full Name / Organization",
  formNamePlaceholder: "e.g., Eng. Ahmed Al-Mansoori",
  formTopicLabel: "Collaboration Track",
  formTopics: [
    "Full-Stack Web / Mobile Platform Development",
    "AI Agents & Workflow Automation",
    "Hardware Prototype / Embedded IoT Invention",
    "Future R&D Study Collaboration or Technical Consulting",
  ],
  formMsgLabel: "Project Brief / Message",
  formMsgPlaceholder: "Briefly describe your project requirements or engineering inquiry...",
  btnSendWhatsApp: "Send via WhatsApp",
  btnSendEmail: "Send via Email",
  validationToast: "Please enter your name and message details first.",
  dispatchWaToast: "Opening WhatsApp with pre-filled message...",
  dispatchEmailToast: "Opening your default email client...",
  footerRights: "— All Rights Reserved © 2026",
  qrCardLink: "Portfolio QR Card",
  qrCardSub: "Scan or download a genuine QR code (PNG / SVG)",
};

export const ui: Record<Lang, UIStrings> = { ar, en };
