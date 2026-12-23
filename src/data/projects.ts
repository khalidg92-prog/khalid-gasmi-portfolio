import type { Project, ProjectTrack } from "@/lib/types";

/**
 * Complete bilingual projects dataset — 20 entries:
 * 7 hardware inventions, 9 software / AI platforms, 4 future R&D studies.
 * All counters on the site (hero, filters, metadata, OG image, /qr) are computed from this array.
 */
export const projects: Project[] = [
  // === A. PAST INVENTIONS & HARDWARE PROTOTYPES (7) ===
  {
    id: "quantum-thermal",
    track: "hardware",
    icon: "fa-wave-square",
    badge: { ar: "اختراع مسجل المفهوم • بدون AI", en: "Past Invention • AI-Free Physics" },
    status: { ar: "مفهوم جائزة الأمير نايف للأمن العربي 2026", en: "Prince Naif Security Award 2026 Concept" },
    title: {
      ar: "الميكروفون الحراري الكمي",
      en: "Quantum Thermal Microphone",
    },
    shortDesc: {
      ar: "نظام استشعار صوتي-حراري فيزيائي خالص يلتقط التغيرات الحرارية الدقيقة للموجات الصوتية عبر الحواجز والأنقاض دون أي اعتماد على الذكاء الاصطناعي.",
      en: "Pure physics acoustic-thermal transduction architecture capturing sub-audible micro-thermal air fluctuations through barriers and rubble without AI dependency.",
    },
    architecture: {
      ar: "يعتمد التصميم على تحويل التغيرات الحرارية النانوية الناتجة عن ضغط الموجات الصوتية ونبضات التنفس إلى إشارات كهربائية نقية عبر تضخيم منخفض الضوضاء ومعالجة إشارة حتمية (Deterministic Signal Processing) لضمان موثوقية مطلقة في عمليات الإنقاذ.",
      en: "Converts micro-thermal fluctuations induced by acoustic pressure waves and respiratory pulses into clean electrical signals using ultra-low-noise analog conditioning and deterministic hardware signal processing with zero cloud or AI latency.",
    },
    highlights: {
      ar: [
        "عمل فيزيائي حتمي 100% دون الحاجة لمعالجات AI أو اتصال بالإنترنت.",
        "اختراق الحواجز الصلبة لالتقاط المؤشرات الحيوية تحت الأنقاض.",
        "مُعدّ ومُقدّم كمفهوم إنقاذ أمني متقدم لجائزة الأمير نايف للأمن العربي 2026.",
      ],
      en: [
        "100% deterministic physics operation with zero AI or cloud dependency.",
        "Penetrates solid barriers to detect faint respiratory and acoustic cues under rubble.",
        "Engineered as a civil-defense rescue concept for the Prince Naif Award for Arab Security 2026.",
      ],
    },
    stack: ["Thermal-Acoustic Transducers", "Analog Signal Conditioning", "Ultra-Low Noise Amp", "Zero-AI Deterministic Physics"],
  },
  {
    id: "safety-jacket",
    track: "hardware",
    icon: "fa-shield-halved",
    badge: { ar: "نموذج أولي وظيفي • IoT", en: "Functional Prototype • Wearable IoT" },
    status: { ar: "نموذج سلامة مرورية ثلاثي الأبعاد", en: "360° Blind-Spot Wearable Prototype" },
    title: {
      ar: "السترة الذكية لحماية سائقي الدراجات النارية",
      en: "Smart Safety Jacket for Motorcyclists",
    },
    shortDesc: {
      ar: "نظام أمان قابل للارتداء بزاوية 360 درجة مزود بمستشعرات فوق صوتية ومحركات اهتزاز لمسية للتحذير المبكر من التصادمات.",
      en: "360-degree blind-spot ultrasonic proximity and haptic-visual collision warning wearable engineered for motorcycle rider protection.",
    },
    architecture: {
      ar: "تعمل مصفوفة مستشعرات HC-SR04 فوق الصوتية مع معالج ESP32 ثنائي النواة لحساب مسافة وسرعة اقتراب المركبات في النقاط العمياء، وتفعيل تنبيهات لمسية متدرجة (Haptic Actuators) وإضاءة LED عالية السطوع مع إدارة طاقة مستقرة.",
      en: "Dual-core ESP32 processes a multi-array of HC-SR04 ultrasonic sensors to compute closing velocity in blind spots, triggering directional PWM haptic actuators and high-luminance warning LEDs powered by regulated Li-Ion circuitry.",
    },
    highlights: {
      ar: [
        "تغطية محيطية للنقاط العمياء والخلفية في أجزاء من الثانية.",
        "تنبيهات اهتزازية اتجاهية تحافظ على تركيز السائق دون تشتيت بصري.",
        "تنظيم طاقة عالي الكفاءة عبر محولات LM2596 ووحدات شحن TP4056.",
      ],
      en: [
        "360-degree real-time proximity scanning for rear and blind-spot hazards.",
        "Directional tactile vibration alerts prevent visual distraction at high speeds.",
        "Stable regulated power architecture utilizing LM2596 buck converters and TP4056.",
      ],
    },
    stack: ["ESP32 Dual-Core", "Multi-Array HC-SR04", "LM2596 Buck Regulation", "TP4056 Li-Ion", "Haptic & LED Array"],
  },
  {
    id: "haptic-spatial-radar",
    track: "hardware",
    icon: "fa-satellite-dish",
    badge: { ar: "نموذج استشعار مكاني مبكر", en: "Early Wearable Prototype" },
    status: { ar: "نظام وعي مكاني لمسي", en: "Tactile Spatial Awareness System" },
    title: {
      ar: "نظام التحذير اللمسي الشخصي والرادار المكاني",
      en: "Personal Haptic Collision-Warning & Spatial Radar Wearable",
    },
    shortDesc: {
      ar: "نموذج أولي مبكر للوعي المكاني يترجم متجهات المسافة والعوائق إلى نبضات لمسية اتجاهية للعمل في بيئات انعدام الرؤية والدخان.",
      en: "Early wearable spatial awareness prototype translating distance vectors into directional tactile pulses for low-visibility and smoke-filled environments.",
    },
    architecture: {
      ar: "يجمع النظام بين مستشعرات قياس المدى فوق الصوتية والضوئية (ToF) ومتحكم دقيق منخفض الاستهلاك للتحكم في مصفوفة محركات الاهتزاز بتعديل عرض النبضة (PWM) لتمثيل قرب العوائق بدقة حسية.",
      en: "Combines ultrasonic and Time-of-Flight (ToF) ranging sensors with a low-power microcontroller driving PWM haptic motor channels to map obstacle proximity onto tactile sensations.",
    },
    highlights: {
      ar: [
        "ملاحة آمنة في البيئات المظلمة أو المليئة بالدخان دون الاعتماد على الرؤية.",
        "تدرج ذكي في شدة وتردد النبضات اللمسية حسب المسافة.",
        "تصميم مدمج خفيف الوزن منخفض استهلاك الطاقة.",
      ],
      en: [
        "Enables obstacle navigation in zero-visibility, smoke, or dust conditions.",
        "Proportional PWM tactile pulse frequency mapped to real-time distance.",
        "Ergonomic ultra-low-power wearable circuit design.",
      ],
    },
    stack: ["Microcontroller Array", "Ultrasonic / ToF Ranging", "PWM Haptic Drivers", "Low-Power Circuitry"],
  },
  {
    id: "offgrid-comms",
    track: "hardware",
    icon: "fa-tower-broadcast",
    badge: { ar: "اتصالات طوارئ هجينة", en: "Off-Grid Emergency RF" },
    status: { ar: "اتصالات إنقاذ بحرية وصحراوية", en: "Marine & Desert Rescue Comms" },
    title: {
      ar: "نظام الاتصالات الهجين خارج الشبكة للطوارئ",
      en: "Hybrid Analog-Digital Off-Grid Emergency Radio",
    },
    shortDesc: {
      ar: "جهاز إرسال واستقبال بعيد المدى يدمج دوائر الترددات التناظرية المستخلصة مع حزم LoRa الرقمية للإنقاذ البحري والصحراوي عند انقطاع الشبكات.",
      en: "Resilient long-range transceiver bridging classic analog RF circuitry with digital LoRa packet telemetry for marine and desert rescue when cellular infrastructure fails.",
    },
    architecture: {
      ar: "هندسة عكسية ودمج احترافي لدوائر RF التناظرية ووحدات الإدخال الميكانيكية الموثوقة مع شرائح LoRa SX1278 لتوفير قناة اتصال مزدوجة النطاق قادرة على إرسال إشارات الاستغاثة والإحداثيات لمسافات شاسعة.",
      en: "Bridges salvaged analog RF stages and tactile rotary/telegraph hardware interfaces with LoRa SX1278 digital transceivers, creating a dual-band emergency beacon resilient against infrastructure blackouts.",
    },
    highlights: {
      ar: [
        "تواصل مستقل تماماً عن أبراج الاتصالات الخلوية والأقمار الصناعية التجارية.",
        "تكامل فريد بين الموثوقية التناظرية والتشفير الرقمي لحزم البيانات.",
        "مصمم خصيصاً لعمليات الإنقاذ في الصحراء والمياه الإقليمية.",
      ],
      en: [
        "100% independent of cellular networks and commercial telecom infrastructure.",
        "Combines analog RF fallback resilience with digital LoRa packet telemetry.",
        "Engineered for rugged desert and coastal rescue operations.",
      ],
    },
    stack: ["LoRa SX1278 Transceivers", "Salvaged Analog RF", "Tactile Rotary/Telegraph UI", "Dual-Band Beacon"],
  },
  {
    id: "obd2-telemetry-node",
    track: "hardware",
    icon: "fa-microchip",
    badge: { ar: "عتاد قياس وتشخيص المركبات", en: "Automotive Hardware Interface" },
    status: { ar: "عقدة قياس CAN-Bus و K-Line", en: "CAN-Bus & K-Line Telemetry Node" },
    title: {
      ar: "وحدة القياس عن بُعد وتشخيص أعطال المركبات",
      en: "Portable Multi-Protocol OBD-II Telemetry & Fault-Capture Node",
    },
    shortDesc: {
      ar: "واجهة عتاد مدمجة لبروتوكولات CAN-bus و K-Line تبث قراءات الوقود، ضغط السحب، وتقديم الإشعال مباشرة إلى محركات التشخيص.",
      en: "Embedded CAN-bus and K-Line hardware interface engineered to stream live fuel trims (STFT/LTFT), MAP pressure, ignition timing advance, and O2 waveforms.",
    },
    architecture: {
      ar: "بنية عتاد صلبة مبنية على شرائح اتصال ELM327/CAN مع دوائر حماية ضد ارتفاع الجهد والحرارة، مصممة لاستطلاع معرفات البيانات (PID Polling) بسرعة عالية وبثها لحظياً لتطبيقات التحليل.",
      en: "Ruggedized ELM327/CAN transceiver hardware protected against automotive thermal and voltage transients, executing high-frequency PID polling to stream live sensor waveforms.",
    },
    highlights: {
      ar: [
        "استطلاع لحظي عالي السرعة لقراءات STFT/LTFT وضغط MAP وحساسات O2.",
        "حماية إلكترونية متكاملة ضد تقلبات الجهد الكهربائي في المركبات.",
        "توافق واسع مع بروتوكولات السيارات الحديثة والكلاسيكية.",
      ],
      en: [
        "High-speed real-time PID polling for STFT/LTFT, MAP, ignition timing, and O2 sensors.",
        "Built-in automotive voltage transient and thermal protection circuitry.",
        "Multi-protocol support across CAN-bus and legacy K-Line ECUs.",
      ],
    },
    stack: ["ELM327 / CAN Transceiver", "Real-Time PID Polling", "Transient Protection", "K-Line Interface"],
  },
  {
    id: "marine-buoy",
    track: "hardware",
    icon: "fa-anchor",
    badge: { ar: "نموذج رصد بيئي وبحري", en: "Marine Telemetry Prototype" },
    status: { ar: "مصمم لمياه الخليج العربي — الشمال", en: "Designed for Arabian Gulf — Al Shamal" },
    title: {
      ar: "عوامة الرصد البحري والساحلي الذكية",
      en: "Coastal & Marine Autonomous Environmental Buoy Prototype",
    },
    shortDesc: {
      ar: "عقدة قياس بحرية ذاتية التغذية بالطاقة الشمسية مصممة لمياه الخليج العربي (الشمال) لمراقبة حرارة المياه وحركة الأمواج والانجراف عبر LoRa.",
      en: "Self-powered solar marine telemetry node designed for Arabian Gulf coastal waters (Al Shamal) monitoring water temperature, wave motion, and GPS drift via LoRa.",
    },
    architecture: {
      ar: "هيكل محكم الإغلاق بمعيار IP68 مزود بشحن شمسي MPPT، وحساسات GPS و IMU لقياس ارتفاع الأمواج والانجراف البحري، مع إرسال البيانات لاسلكياً عبر LoRa إلى محطات الاستقبال الساحلية.",
      en: "Hermetically sealed IP68 marine enclosure integrating MPPT solar charging, GPS/IMU motion sensors, and thermal probes relaying live coastal telemetry over long-range LoRa to shore stations.",
    },
    highlights: {
      ar: [
        "تشغيل ذاتي مستمر بالطاقة الشمسية في البيئة البحرية عالية الرطوبة.",
        "تتبع دقيق للانجراف البحري وحركة الأمواج ودرجة حرارة المياه.",
        "بث لاسلكي بعيد المدى إلى الشاطئ دون الحاجة لشبكات خلوية بحرية.",
      ],
      en: [
        "Autonomous solar MPPT power system engineered for harsh Gulf marine conditions.",
        "Real-time wave motion (IMU), water temperature, and GPS drift tracking.",
        "Long-range LoRa shore relay eliminating offshore cellular costs.",
      ],
    },
    stack: ["Solar MPPT Charging", "LoRa Long-Range Telemetry", "Hermetic IP68 Enclosure", "GPS / IMU Sensors"],
  },
  {
    id: "emf-radio-cleaner",
    track: "hardware",
    icon: "fa-radio",
    badge: { ar: "ابتكار وتطوير • تحويل راديو", en: "Conceptual R&D • Radio Conversion" },
    status: { ar: "مشروع ابتكار وتطوير (مفهوم)", en: "Conceptual R&D Project" },
    title: {
      ar: "جهاز ذكي لتنظيف المجال الكهرومغناطيسي (تحويل راديو عادي)",
      en: "Smart Electromagnetic Field Cleaning Device (Radio Conversion)",
    },
    shortDesc: {
      ar: "مشروع ابتكار وتطوير لتحويل راديو عادي إلى جهاز ذكي مخصص لتنظيف وتحسين المجال الكهرومغناطيسي.",
      en: "Conceptual R&D project converting a conventional radio into a smart device designed to analyze and mitigate electromagnetic field (EMF) interference.",
    },
    architecture: {
      ar: "يُعاد توظيف دائرة الاستقبال والهوائي في الراديو العادي لرصد مستويات التداخل الكهرومغناطيسي المحيط، مع إضافة متحكم دقيق يحلل الإشارة ويعرض القراءات، ودراسة مراحل ترشيح وتدريع لتقليل التداخل وتحسين المجال.",
      en: "Repurposes the conventional radio's receiver stage and antenna to sense ambient electromagnetic interference, adds a microcontroller to analyze and display the readings, and explores filtering and shielding stages to reduce the interference.",
    },
    highlights: {
      ar: [
        "تحويل جهاز راديو تقليدي إلى منصة رصد وتحليل للمجال الكهرومغناطيسي.",
        "تحليل ذكي لمستويات التداخل وعرضها بشكل مفهوم للمستخدم.",
        "دراسة حلول ترشيح وتدريع لتنظيف وتحسين المجال الكهرومغناطيسي.",
      ],
      en: [
        "Turns an everyday analog radio into an EMF sensing and analysis platform.",
        "Smart analysis of interference levels with clear, readable output.",
        "Explores filtering and shielding approaches to mitigate EMF interference.",
      ],
    },
    stack: ["Analog Radio Conversion", "RF / EMF Sensing", "Microcontroller Analysis", "Filtering & Shielding (Concept)"],
  },

  // === B. DEPLOYED SOFTWARE & AI ARCHITECTURES (9) ===
  {
    id: "jone-real-estate-app",
    track: "software",
    icon: "fa-mobile-screen-button",
    badge: { ar: "تطبيق جوال منشور • Flutter", en: "Published Mobile App • Flutter" },
    status: { ar: "منشور على Google Play — J ONE Real Estate، قطر", en: "Live on Google Play — J ONE Real Estate, Qatar" },
    title: {
      ar: "تطبيق جي ون العقاري (J ONE Real Estate) على Google Play",
      en: "J ONE Real Estate — Android App on Google Play",
    },
    shortDesc: {
      ar: "تطبيق عقاري ثنائي اللغة (عربي / إنجليزي) منشور رسمياً على متجر Google Play لشركة J ONE Real Estate في قطر: تصفح العقارات والمشاريع على المخطط، حاسبات التمويل والعائد، حفظ المفضلة، وحجز المعاينات مباشرة.",
      en: "Bilingual (Arabic / English) real estate app officially published on Google Play for J ONE Real Estate in Qatar: browse properties and off-plan projects, mortgage & yield calculators, saved favorites, and direct viewing bookings.",
    },
    architecture: {
      ar: "تطبيق Flutter بإدارة حالة Riverpod وتوجيه go_router، يقرأ العقارات والوسائط مباشرة من Supabase (PostgreSQL) عبر عروض عامة ودوال RPC محمية بحدود معدل الطلبات لحجز المعاينات وطلبات العقارات. المفضلة والإعدادات تُحفظ محلياً على الجهاز دون حسابات مستخدمين، مع روابط تطبيق Android موثقة (App Links) لنطاق j‑onerealty.com، وبناء وتوقيع آلي عبر Codemagic CI لرفع حزم AAB إلى Google Play.",
      en: "Flutter app with Riverpod state and go_router navigation, reading listings and media straight from Supabase (PostgreSQL) through public views and rate-limited RPCs for viewing bookings and property requests. Favorites and settings stay on the device with no user accounts, verified Android App Links tie the app to j-onerealty.com, and Codemagic CI builds and signs the AAB for Google Play.",
    },
    highlights: {
      ar: [
        "منشور رسمياً على متجر Google Play باسم المطوّر KHALID GASMI (الحزمة qa.jone.app).",
        "واجهة عربية (RTL) وإنجليزية كاملة مع التبديل الفوري بين اللغتين.",
        "بحث وتصفية العقارات والمشاريع على المخطط، مع معرض صور وتفاصيل السعر والدفعة الأولى.",
        "حجز المعاينات بمواعيد متاحة لحظياً بتوقيت قطر، وتواصل مباشر عبر واتساب.",
        "خصوصية بالتصميم: لا حسابات ولا أدوات تتبع أو تحليلات، والمفضلة محفوظة على الجهاز فقط.",
      ],
      en: [
        "Officially published on Google Play under developer KHALID GASMI (package qa.jone.app).",
        "Full Arabic (RTL) and English interface with instant language switching.",
        "Property and off-plan project search & filters, photo galleries, price and down-payment details.",
        "Viewing bookings against live available slots in Qatar time, plus direct WhatsApp inquiries.",
        "Privacy by design: no accounts, no analytics or tracking SDKs, favorites stored on the device only.",
      ],
    },
    stack: ["Flutter", "Supabase", "Riverpod", "Android App Links", "Codemagic CI", "Bilingual (AR/EN)"],
    playStoreUrl: "https://play.google.com/store/apps/details?id=qa.jone.app",
    appIcon: "/images/jone-app/icon.webp",
    screens: [
      {
        src: "/images/jone-app/screen-1.webp",
        width: 720,
        height: 1303,
        alt: { ar: "الشاشة الرئيسية لتطبيق J ONE: البحث وتصفح العقارات في قطر", en: "J ONE app home screen: search and browse properties in Qatar" },
      },
      {
        src: "/images/jone-app/screen-2.webp",
        width: 720,
        height: 1303,
        alt: { ar: "شاشة البحث في تطبيق J ONE مع بطاقات العقارات", en: "J ONE app search screen with property cards" },
      },
      {
        src: "/images/jone-app/screen-3.webp",
        width: 720,
        height: 1303,
        alt: { ar: "صفحة تفاصيل العقار مع السعر والدفعة الأولى", en: "Property details page with price and down payment" },
      },
      {
        src: "/images/jone-app/screen-4.webp",
        width: 720,
        height: 1303,
        alt: { ar: "شاشة حجز معاينة باختيار اليوم والوقت", en: "Book-a-viewing screen with day and time selection" },
      },
    ],
  },
  {
    id: "jone-virtual-ai-office",
    track: "software",
    icon: "fa-building-user",
    badge: { ar: "منصة وكلاء ذكاء اصطناعي • PropTech", en: "Live Multi-Agent AI Platform • PropTech" },
    status: { ar: "منشورة مباشرة — J ONE Real Estate، قطر", en: "Live — J ONE Real Estate, Qatar" },
    title: {
      ar: "مكتب J ONE الذكي الافتراضي (Virtual AI Office)",
      en: "J ONE Virtual AI Office",
    },
    shortDesc: {
      ar: "مكتب ذكاء اصطناعي افتراضي تفاعلي (Virtual AI Office) لشركة J ONE Real Estate في قطر، مدعوم بقاعدة بيانات Supabase ووكلاء ذكاء اصطناعي متخصصين في الوساطة والتسويق والمالية والتحليل القانوني والمحادثة المباشرة بالعربية والإنجليزية.",
      en: "Interactive isometric Virtual AI Office for J ONE Real Estate in Qatar, powered by Supabase and specialized AI agents handling operations, brokerage, finance, legal analysis, marketing, and live bilingual (EN/AR) voice & text collaboration.",
    },
    architecture: {
      ar: "مساحة عمل متعددة الوكلاء بتصميم ثلاثي الأبعاد متساوي القياس (Isometric)، يشغل كل مكتب فيها وكيل ذكاء اصطناعي متخصص: مدير المكتب، وكيل الفرز والتأهيل، المحلل المالي، وكيل التنسيق والحجز، المستشار العقاري، وكيل التسويق، ومدقق الجودة والبيانات. يتحرك الوكلاء بين مناطق المكتب (المكاتب، الاجتماعات، الاستراحة، المصلى) وينفذون الأدوات فعلياً على الخادم، بينما تحافظ Supabase على مزامنة لحظية للعقارات والحجوزات والاجتماعات وسجل المحادثات، مع واجهة محادثة صوتية ونصية ثنائية اللغة تتيح التحدث مع الفريق بأكمله.",
      en: "An isometric multi-agent workspace where every desk is staffed by a specialized AI agent: Office Manager, Qualification Agent, Financial Analyst, Booking & Coordination Agent, Real Estate Advisor, Marketing Agent, and QA & Data Auditor. Agents move between office zones (workstations, meeting room, lounge, prayer room) and execute real tools on the server, while Supabase keeps properties, bookings, meetings, and the conversation log in live sync — all driven from a bilingual (EN/AR) voice & text console that talks to the whole team at once.",
    },
    highlights: {
      ar: [
        "سبعة وكلاء ذكاء اصطناعي متخصصين يتعاونون داخل مكتب افتراضي تفاعلي: مدير المكتب، الفرز والتأهيل، المحلل المالي، التنسيق والحجز، المستشار العقاري، التسويق، ومدقق الجودة والبيانات.",
        "مزامنة مباشرة عبر Supabase — يتحرك الوكلاء وينفذون الأدوات فعلياً على الخادم مع سجل نشاط ومحادثة لحظي.",
        "محادثة صوتية ونصية بالعربية والإنجليزية مع إجراءات سريعة: بحث عقار، تمويل وعائد، التملك الحر، ونص تسويقي.",
        "ساعة الدوحة المباشرة وعداد الصلاة القادمة، مع وضعي النهار والليل وتتبع نشاط الوكلاء.",
        "وحدات تشغيلية سريعة: العقارات، الحاسبة، الحجوزات، والاجتماعات.",
      ],
      en: [
        "Seven specialized AI agents collaborating in a navigable isometric office: Office Manager, Qualification Agent, Financial Analyst, Booking & Coordination Agent, Real Estate Advisor, Marketing Agent, and QA & Data Auditor.",
        "Live Supabase sync — agents visibly move and execute real server-side tools, streamed to a real-time chat & activity log.",
        "Bilingual EN/AR voice & text interface with quick actions: property search, financing & yield, freehold ownership, and marketing copy.",
        "Live Doha clock and next-prayer countdown, plus day/night modes and agent activity tracking.",
        "Quick operational modules: Properties, Calculator, Bookings, and Meetings.",
      ],
    },
    stack: ["Multi-Agent AI", "Supabase", "Real-Time Operations", "Bilingual (EN/AR)", "Voice & Text Interface", "PropTech"],
    image: {
      src: "/images/ai.png",
      width: 1360,
      height: 566,
      alt: {
        ar: "لقطة شاشة لمكتب J ONE الذكي الافتراضي: مكتب ثلاثي الأبعاد يعمل فيه وكلاء الذكاء الاصطناعي مع لوحة المحادثة والسجل",
        en: "Screenshot of the J ONE Virtual AI Office: an isometric office staffed by AI agents beside the chat & activity log panel",
      },
    },
    liveUrl: "https://office.j-onerealty.com",
  },
  {
    id: "richie-car",
    track: "software",
    icon: "fa-car-burst",
    badge: { ar: "منصة ذكاء اصطناعي للسيارات", en: "Deployed AI Diagnostic Engine" },
    status: { ar: "تشخيص استباقي وعزل للأعطال", en: "Root-Cause Fault Isolation" },
    title: {
      ar: "تطبيق ريتشي كار — تشخيص أعطال السيارات بالذكاء الاصطناعي",
      en: "Richie Car — AI Automotive Diagnostic Engine",
    },
    shortDesc: {
      ar: "نظام ذكي لعزل الأعطال يربط رسوم حساسات OBD-II الحية وسلوك الفاكيوم ونظام EVAP مع أشجار الأعراض الميكانيكية لتحديد القطعة المتعطلة بدقة.",
      en: "Intelligent fault-isolation system correlating live OBD-II sensor graphs, vacuum/EVAP behavior, and mechanical symptom trees to pinpoint root-cause component failures.",
    },
    architecture: {
      ar: "محرك تشخيص يجمع بين قواعد الفيزياء الميكانيكية وهندسة موجهات الذكاء الاصطناعي لتحليل التليمترية الحية وعزل السبب الجذري للعطل بدلاً من الاكتفاء بقراءة أكواد الخطأ العامة.",
      en: "Combines multi-make mechanical rule trees with specialized AI diagnostic inference to parse live OBD-II telemetry streams and isolate exact component failures.",
    },
    highlights: {
      ar: [
        "تحليل مترابط لقراءات الحساسات الحية وسلوك نظام التبخير والفاكيوم.",
        "تحديد السبب الجذري للعطل وتقليل تكاليف تبديل القطع العشوائي.",
        "دعم متعدد لطرازات السيارات بواجهة تحليل واضحة.",
      ],
      en: [
        "Correlates live sensor graphs, fuel trims, and vacuum/EVAP patterns.",
        "Pinpoints root-cause component failures rather than generic DTC descriptions.",
        "Multi-make diagnostic rule engine with structured repair guidance.",
      ],
    },
    stack: ["AI Diagnostic Prompts", "Live OBD-II Parsing", "Multi-Make Rule Engine", "Next.js & Supabase"],
  },
  {
    id: "proptech-dima",
    track: "software",
    icon: "fa-building-shield",
    badge: { ar: "منظومة سحابية + المساعدة «ديما»", en: "Full-Stack PropTech & AI" },
    status: { ar: "منصة ويب + تطبيق جوال + TOTP 2FA", en: "Web + Flutter + TOTP 2FA" },
    title: {
      ar: "منظومة العقارات الذكية والمساعدة الرقمية «ديما»",
      en: 'Enterprise Real Estate PropTech Ecosystem & "Dima" AI Assistant',
    },
    shortDesc: {
      ar: "منصة عقارية ثنائية اللغة متكاملة تشمل موقع ويب، تطبيق Flutter، بوابة موظفين بمصادقة TOTP، تنبيهات WhatsApp Cloud API، والمساعدة الذكية «ديما».",
      en: 'Full-stack bilingual real estate web platform, Flutter mobile app, staff portal with TOTP 2FA, automated WhatsApp Cloud API alerts, and conversational AI assistant "Dima".',
    },
    architecture: {
      ar: "معمارية سحابية متكاملة مبنية على Next.js و Flutter و Supabase Edge Functions مع مشغلات PostgreSQL Triggers لإرسال إشعارات WhatsApp Business API الفورية، ومدعومة بالمساعدة الذكية «ديما» المتقنة للهجة القطرية والإنجليزية.",
      en: 'Unified cloud architecture powered by Next.js, Flutter, and Supabase Edge Functions with PostgreSQL triggers dispatching real-time WhatsApp Cloud API alerts, fronted by "Dima" AI fluent in Qatari Arabic and English.',
    },
    highlights: {
      ar: [
        "المساعدة الذكية «ديما» تتحدث اللهجة القطرية والإنجليزية بطلاقة لخدمة العملاء 24/7.",
        "بوابة موظفين محمية بالمصادقة الثنائية TOTP لإدارة العقارات والعملاء.",
        "تزامن لحظي بين الموقع الإلكتروني وتطبيق الجوال وإشعارات واتساب التلقائية.",
      ],
      en: [
        'Conversational AI assistant "Dima" fluent in Qatari Arabic and English.',
        "Enterprise staff portal protected with TOTP two-factor authentication.",
        "Real-time synchronization across Web, Flutter mobile app, and WhatsApp webhooks.",
      ],
    },
    stack: ["Next.js & Flutter", "Supabase Edge Functions", "PostgreSQL Triggers", "WhatsApp Cloud API", "TOTP Security", "Dima AI"],
  },
  {
    id: "richie-milano-alirglobal",
    track: "software",
    icon: "fa-bag-shopping",
    badge: { ar: "منصات تجارة إلكترونية عالمية", en: "Production E-Commerce" },
    status: { ar: "أداء فائق على شبكة Vercel Edge", en: "Deployed on Vercel Edge Network" },
    title: {
      ar: "منصات التجارة الإلكترونية العالمية Richie Milano & AlirGlobal",
      en: "Richie Milano & AlirGlobal E-Commerce Platforms",
    },
    shortDesc: {
      ar: "منصات تجارية عالية السرعة ثنائية اللغة (عربي/إنجليزي) منشورة على Vercel مع بوابات دفع متكاملة، كتالوجات ديناميكية، وأنظمة QR متجهة.",
      en: "High-speed bilingual commercial platforms deployed on Vercel with integrated payment gateways, dynamic catalogs, and vector QR branding pipelines.",
    },
    architecture: {
      ar: "بنية Next.js App Router محسّنة للسرعة ومحركات البحث على شبكة Vercel Edge Network، مع دعم التبديل السلس RTL/LTR، وتكامل بوابات الدفع الإلكتروني وتوليد رموز QR بصيغ SVG للطباعة.",
      en: "Built on Next.js App Router and Vercel Edge Network with native RTL/LTR bilingual localization, secure payment gateway pipelines, and automated vector SVG QR branding.",
    },
    highlights: {
      ar: [
        "سرعة تحميل فائقة وتجربة تسوق سلسة باللغتين العربية والإنجليزية.",
        "تكامل آمن مع بوابات الدفع الإلكتروني وإدارة الطلبات.",
        "توليد تلقائي لرموز QR عالية الدقة للطباعة والتغليف التجاري.",
      ],
      en: [
        "Sub-second global page loads on Vercel Edge Network with full RTL/LTR support.",
        "Seamless payment gateway integration and dynamic inventory catalogs.",
        "Automated vector QR branding pipeline for packaging and print.",
      ],
    },
    stack: ["Next.js App Router", "Vercel Edge Network", "Bilingual i18n", "Payment Gateways", "Vector QR Pipeline"],
  },
  {
    id: "hermes-agent",
    track: "software",
    icon: "fa-robot",
    badge: { ar: "وكيل ذكاء اصطناعي مستقل", en: "Autonomous AI Agent" },
    status: { ar: "أتمتة النشر واستقطاب العملاء", en: "Multi-Channel Lead & Publishing" },
    title: {
      ar: "وكيل الذكاء الاصطناعي المستقل للنشر وتوليد العملاء Hermes",
      en: "Hermes Autonomous AI Lead & Publishing Agent",
    },
    shortDesc: {
      ar: "محرك أتمتة ذكي لتنسيق المتصفح والنشر التلقائي متعدد القنوات واستقطاب العملاء المحتملين ومزامنتهم مع أنظمة إدارة العملاء.",
      en: "Automated browser-orchestration and social media publishing pipeline capable of multi-channel content distribution and automated lead capture.",
    },
    architecture: {
      ar: "تنسيق متقدم لوكلاء النماذج اللغوية (LLM Agent Workflows) مع أتمتة المتصفح والجدولة الذكية لنشر المحتوى عبر المنصات الرقمية واستخلاص بيانات العملاء المحتملين وتحديثها تلقائياً.",
      en: "Orchestrates autonomous LLM agent workflows with headless browser automation and scheduling engines to execute multi-channel publishing and automated CRM lead capture.",
    },
    highlights: {
      ar: [
        "نشر تلقائي منسق عبر منصات التواصل والقنوات الرقمية.",
        "استقطاب وتأهيل العملاء المحتملين آلياً على مدار الساعة.",
        "مزامنة فورية للبيانات مع قواعد البيانات وأنظمة CRM.",
      ],
      en: [
        "Autonomous multi-channel content scheduling and distribution.",
        "24/7 automated lead discovery, enrichment, and CRM synchronization.",
        "Resilient browser-orchestration workflows with deterministic guardrails.",
      ],
    },
    stack: ["Browser Automation", "LLM Agent Workflows", "Automated Scheduling", "CRM Sync APIs"],
  },
  {
    id: "madar-educational-os",
    track: "software",
    icon: "fa-school-lock",
    badge: { ar: "تقنيات التعليم • قطر", en: "Education Tech • Qatar" },
    status: { ar: "نظام تشغيل تعليمي آمن", en: "Secure Educational OS" },
    title: { ar: "نظام مدار التعليمي", en: "Madar Educational OS" },
    shortDesc: {
      ar: "نظام تشغيل تعليمي مقفل للمدارس في قطر، يشغّل التطبيقات التعليمية داخل بيئات معزولة دون وصول غير مصرح به للإنترنت أو ملفات النظام. تطبيق الطالب فيه مكتوب بلغة «حمد» العربية.",
      en: "A locked-down educational operating system for schools in Qatar that runs learning apps in isolated sandboxes without unauthorized internet or system-file access. Its student app is written in Hamad, an Arabic programming language.",
    },
    architecture: {
      ar: "نظام تشغيل مقفل، تطبيق الطالب فيه مكتوب بلغة «حمد» البرمجية العربية. يشغّل كل تطبيق تعليمي داخل بيئة معزولة (Sandbox) خاصة به، ويمنع افتراضياً أي وصول غير مصرح به إلى الإنترنت أو ملفات النظام، ليبقى الجهاز مقفلاً ومخصصاً للتعلم فقط.",
      en: "A locked-down operating system whose student app is written in the Arabic programming language Hamad. Each learning app runs inside its own isolated sandbox, and unauthorized internet or system-file access is denied by default, keeping school devices locked down and dedicated to learning.",
    },
    highlights: {
      ar: [
        "نظام تشغيل تعليمي مستقل ومقفل مصمم للمدارس في قطر.",
        "تشغيل كل تطبيق تعليمي داخل بيئة معزولة وآمنة.",
        "منع الوصول غير المصرح به إلى الإنترنت وملفات النظام.",
        "تطبيق الطالب مكتوب بلغة «حمد» البرمجية العربية.",
      ],
      en: [
        "Standalone, locked-down operating system designed for schools in Qatar.",
        "Every learning app runs in its own isolated, secure sandbox.",
        "Blocks unauthorized internet and system-file access.",
        "Student app written in the Arabic programming language Hamad.",
      ],
    },
    stack: ["Educational OS", "Sandboxed Security", "Hamad Language", "Qatar EdTech"],
    pagePath: "/madar",
  },
  {
    id: "hamad-systems-language",
    track: "software",
    icon: "fa-terminal",
    badge: { ar: "تصميم لغات البرمجة", en: "Language Design" },
    status: { ar: "لغة برمجة نظم عربية", en: "Arabic Systems Language" },
    title: { ar: "لغة حمد البرمجية", en: "Hamad Systems Language" },
    shortDesc: {
      ar: "لغة برمجة نظم عربية صُممت خصيصاً لنظام «مدار»، تفرض قيوداً أمنية صارمة وتضمن تشغيل التطبيقات داخل بيئات معزولة وآمنة.",
      en: "A custom Arabic systems programming language designed specifically for Madar, enforcing strict security constraints and isolated runtime execution for educational and embedded applications.",
    },
    architecture: {
      ar: "لغة برمجة نظم بكلمات عربية صُممت مع نظام «مدار»، تُفرض فيها القيود الأمنية على مستوى اللغة نفسها، ويعمل كل برنامج داخل بيئة تشغيل معزولة، مما يجعلها مناسبة للتطبيقات التعليمية والأنظمة المدمجة.",
      en: "An Arabic-keyword systems programming language co-designed with Madar. Security constraints are enforced by the language itself and every program executes in an isolated runtime, making it suitable for educational and embedded applications.",
    },
    highlights: {
      ar: [
        "لغة برمجة نظم بصياغة عربية مصممة لنظام «مدار».",
        "قيود أمنية صارمة مفروضة على مستوى اللغة.",
        "تشغيل معزول للبرامج يمنع الوصول غير المصرح به.",
        "موجهة للتطبيقات التعليمية والأنظمة المدمجة.",
      ],
      en: [
        "Arabic-syntax systems language built for the Madar OS.",
        "Strict security constraints enforced at the language level.",
        "Isolated runtime execution that blocks unauthorized access.",
        "Targets educational and embedded applications.",
      ],
    },
    stack: ["Arabic Systems Language", "Security Constraints", "Isolated Runtime", "Language Design"],
    pagePath: "/hamad",
  },
  {
    id: "paperclip-agent-orchestration",
    track: "software",
    icon: "fa-diagram-project",
    badge: { ar: "تنسيق وكلاء الذكاء الاصطناعي", en: "Multi-Agent Orchestration" },
    status: { ar: "خادم مخصص مستضاف ذاتياً", en: "Self-Hosted on a Dedicated Server" },
    title: {
      ar: "بناء وإدارة وكلاء الذكاء الاصطناعي عبر Paperclip",
      en: "Paperclip Multi-Agent Orchestration",
    },
    shortDesc: {
      ar: "منظومة تشغيل وإدارة وكلاء الذكاء الاصطناعي عبر Paperclip على خادم مخصص مع ربط الـ webhooks والأنظمة التشغيلية لأتمتة المهام العقارية والتسويقية وخدمة التطبيقات في الخلفية.",
      en: "Self-hosted Paperclip agent orchestration running on a dedicated server (with webhook pipelines and operational integrations) to coordinate specialized AI agents supporting real estate, lead generation, and automated workflows.",
    },
    architecture: {
      ar: "منصة Paperclip مستضافة ذاتياً على خادم مخصص، تنسّق فريقاً من وكلاء الذكاء الاصطناعي المتخصصين، وتستقبل الأحداث عبر مسارات webhooks، وترتبط بالأنظمة التشغيلية لتنفيذ المهام العقارية والتسويقية وخدمة التطبيقات في الخلفية.",
      en: "A self-hosted Paperclip deployment on a dedicated server coordinates a team of specialized AI agents. Webhook pipelines feed events in, and operational integrations let the agents run real-estate, lead-generation and background application workflows.",
    },
    highlights: {
      ar: [
        "استضافة ذاتية لمنصة Paperclip على خادم مخصص.",
        "تنسيق وكلاء ذكاء اصطناعي متخصصين في مهام مختلفة.",
        "مسارات webhooks وربط مع الأنظمة التشغيلية.",
        "أتمتة المهام العقارية والتسويقية واستقطاب العملاء.",
      ],
      en: [
        "Self-hosted Paperclip orchestration on a dedicated server.",
        "Coordinates specialized AI agents across different roles.",
        "Webhook pipelines and operational system integrations.",
        "Automates real-estate, marketing and lead-generation workflows.",
      ],
    },
    stack: ["Paperclip", "AI Agents", "Server Orchestration", "Webhooks & Automation"],
  },

  // === C. FUTURE R&D STUDIES & FRONTIER CONCEPTS 2026–2030 (4) ===
  {
    id: "study-subrubble-array",
    track: "future",
    icon: "fa-atom",
    badge: { ar: "دراسة مستقبلية 2026–2030", en: "Future R&D Study 2026–2030" },
    status: { ar: "المرحلة الثانية R&D / دراسة براءة اختراع", en: "R&D Phase II / Patent Study" },
    title: {
      ar: "دراسة مصفوفة الإنقاذ الحراري والصوتي تحت الأنقاض",
      en: "Bio-Thermal & Acoustic Sub-Rubble Rescue Array",
    },
    shortDesc: {
      ar: "دراسة دمج متعدد الحساسات تجمع بين الميكروفونات الحرارية الكمية وتثليث المصفوفات الصوتية لتحديد مواقع المحاصرين بدقة دون اتصال سحابي.",
      en: "Next-generation multi-sensor fusion study combining quantum thermal microphones with directional phased-array acoustic triangulation to locate trapped survivors offline.",
    },
    architecture: {
      ar: "تطوير خوارزميات تثليث مكاني (Phased-Array Triangulation) تربط عدة وحدات من الميكروفون الحراري الكمي لتكوين خريطة حرارية-صوتية ثلاثية الأبعاد لمواقع الناجين تحت الأنقاض بدقة سنتيمترية دون الاعتماد على السحابة.",
      en: "Fuses an array of quantum thermal microphones with directional phased-array acoustic triangulation to reconstruct 3D survivor coordinates beneath collapsed structures without cloud connectivity.",
    },
    highlights: {
      ar: [
        "تحديد الموقع ثلاثي الأبعاد للناجين عبر دمج الإشارات الحرارية والصوتية.",
        "عمل ميداني مستقل بالكامل في مناطق الكوارث المعزولة.",
        "المرحلة الثانية من البحث والتطوير تمهيداً لتسجيل براءة اختراع متكاملة.",
      ],
      en: [
        "3D spatial localization of trapped survivors via thermal-acoustic sensor fusion.",
        "Zero-connectivity field operation designed for disaster zones.",
        "Advancing through R&D Phase II toward formal patent filing.",
      ],
    },
    stack: ["Phased-Array Triangulation", "Quantum Thermal Fusion", "Embedded DSP", "R&D Phase II / Patent Study"],
  },
  {
    id: "study-neuro-adaptive",
    track: "future",
    icon: "fa-brain",
    badge: { ar: "دراسة بحثية متقدمة", en: "Frontier Signal Study" },
    status: { ar: "دراسة نظرية ومعالجة إشارات حيوية", en: "Theoretical & Signal Processing Study" },
    title: {
      ar: "دراسة الواجهات العصبية التكيفية ومعالجة الإشارات الحيوية",
      en: "Neuro-Adaptive Human-Machine Interface & Reality Decoding Telemetry",
    },
    shortDesc: {
      ar: "بحث استكشافي مستلهم من الفسيولوجيا العصبية وفك تشفير إشارات EEG الحيوية غير الجراحية لترجمة الحالات الإدراكية الدقيقة إلى أوامر عتاد حتمية.",
      en: "Exploratory research inspired by neurophysiology and non-invasive EEG/biometric signal decoding to translate micro-cognitive states into deterministic hardware commands.",
    },
    architecture: {
      ar: "تحليل الترددات الدماغية والإشارات الحيوية الدقيقة باستخدام مرشحات رقمية متقدمة لاستخلاص أنماط التركيز والاستجابة العصبية وتحويلها إلى بروتوكولات تحكم آمنة للأنظمة المدمجة.",
      en: "Applies adaptive digital filtering to non-invasive EEG and biometric telemetry streams, decoding micro-cognitive intent patterns into deterministic low-latency hardware control signals.",
    },
    highlights: {
      ar: [
        "معالجة غير جراحية للإشارات العصبية والحيوية بدقة زمنية عالية.",
        "ترجمة الأنماط الإدراكية إلى أوامر تحكم حتمية للأنظمة الحساسة.",
        "نموذج بحثي متقدم للتفاعل المباشر بين الإنسان والآلة.",
      ],
      en: [
        "Non-invasive EEG and biometric signal filtering and feature extraction.",
        "Translates micro-cognitive states into deterministic hardware triggers.",
        "Foundational research for next-generation assistive and industrial HMIs.",
      ],
    },
    stack: ["Non-Invasive EEG Telemetry", "Biometric DSP", "Cognitive State Decoding", "Theoretical R&D Study"],
  },
  {
    id: "study-solar-lora-mesh",
    track: "future",
    icon: "fa-solar-panel",
    badge: { ar: "مخطط بنية تحتية مستقبلية", en: "Architecture Blueprint" },
    status: { ar: "مخطط معماري ومحاكاة ميدانية — قطر", en: "Architecture Blueprint & Field Simulation" },
    title: {
      ar: "دراسة شبكة استشعار شمسية ذاتية التشغيل للمناطق الصحراوية والساحلية",
      en: "Autonomous Solar-LoRa Mesh Grid for Arid & Coastal Zones",
    },
    shortDesc: {
      ar: "معمارية اتصالات شبكية لامركزية بدون بنية تحتية تستخدم عقد ESP32/LoRa فائقة التوفير للطاقة للأمن البيئي والسلامة البحرية في قطر.",
      en: "Decentralized zero-infrastructure mesh communication architecture using ultra-low-power ESP32/LoRa nodes for environmental security, marine safety, and remote asset tracking across Qatar.",
    },
    architecture: {
      ar: "تصميم شبكة عقدية ذاتية الالتئام (Self-Healing Mesh Network) تعمل بالطاقة الشمسية وتغطي المناطق الصحراوية والساحلية في قطر لنقل بيانات الطقس، السلامة البحرية، وتتبع الأصول البعيدة دون الحاجة لأبراج اتصالات.",
      en: "Self-healing solar-powered LoRa mesh topology engineered for Qatari arid and coastal corridors, relaying environmental telemetry, marine distress beacons, and asset tracking with zero telecom infrastructure.",
    },
    highlights: {
      ar: [
        "تغطية واسعة للمناطق الصحراوية والساحلية بدون تكاليف بنية تحتية.",
        "استهلاك طاقة فائق الانخفاض مع تشغيل شمسي مستدام على مدار العام.",
        "توجيه شبكي ذكي يضمن استمرارية نقل البيانات حتى عند تعطل إحدى العقد.",
      ],
      en: [
        "Zero-infrastructure mesh coverage across remote desert and coastal zones.",
        "Ultra-low-power sleep cycles paired with year-round solar harvesting.",
        "Self-healing packet routing ensures uninterrupted telemetry delivery.",
      ],
    },
    stack: ["Self-Healing LoRa Mesh", "Ultra-Low-Power ESP32", "Solar Harvesting", "Field Simulation Study"],
  },
  {
    id: "study-edge-ai-twin",
    track: "future",
    icon: "fa-gauge-high",
    badge: { ar: "دراسة الذكاء الاصطناعي على الحافة", en: "Edge-AI Predictive Study" },
    status: { ar: "دراسة تكميم النماذج وبيانات التليمترية", en: "Model Quantization & Telemetry Study" },
    title: {
      ar: "دراسة التوأم الرقمي والتنبؤ بالأعطال الميكانيكية على الحافة Edge-AI",
      en: "Edge-AI Predictive Automotive & Fleet Digital Twin",
    },
    shortDesc: {
      ar: "تشغيل نماذج عصبية مكماة مباشرة على عتاد OBD-II المحلي للتنبؤ بتآكل مضخة المياه وملفات الإشعال والمحول الحفاز قبل التعطل بأسابيع دون إنترنت.",
      en: "Running quantized neural models directly on local vehicle OBD-II hardware to predict water pump, ignition coil, catalytic, and transmission wear weeks before failure without internet access.",
    },
    architecture: {
      ar: "ضغط وتكميم نماذج التعلم الآلي (Model Quantization) لتعمل محلياً على المتحكمات الدقيقة داخل المركبة، وبناء توأم رقمي لحظي يحلل الانحرافات الدقيقة في التليمترية للتنبؤ المبكر بالأعطال الميكانيكية.",
      en: "Compresses and quantizes predictive neural networks to execute directly on local vehicle microcontroller hardware, maintaining an offline Digital Twin that forecasts component degradation weeks in advance.",
    },
    highlights: {
      ar: [
        "تنبؤ استباقي بأعطال مضخة المياه، الكويلات، المحول الحفاز، وناقل الحركة.",
        "معالجة محلية 100% على العتاد المدمج دون الحاجة لاتصال بالإنترنت.",
        "خفض تكاليف صيانة الأساطيل ومنع التوقف المفاجئ للمركبات.",
      ],
      en: [
        "Forecasts water pump, ignition coil, catalytic converter, and transmission wear early.",
        "100% offline Edge-AI inference running directly on embedded OBD-II nodes.",
        "Reduces fleet downtime and prevents catastrophic mechanical failures.",
      ],
    },
    stack: ["Quantized Edge-AI", "Automotive Digital Twin", "Embedded OBD-II Hardware", "Predictive Telemetry Dataset"],
  },
];

export const countByTrack = (track: ProjectTrack) => projects.filter((p) => p.track === track).length;
