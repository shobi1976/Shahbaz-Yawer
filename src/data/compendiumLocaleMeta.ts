export interface CompendiumLocaleMeta {
  code: string;
  hreflang: string;
  htmlLang: string;
  dir: 'ltr' | 'rtl';
  name: string;
  nativeName: string;
  flag: string;
  canonicalPath: string;
  seoTitle: string;
  seoDescription: string;
}

export const COMPENDIUM_LOCALE_META: readonly CompendiumLocaleMeta[] = [
  {
    code: 'en',
    hreflang: 'en',
    htmlLang: 'en',
    dir: 'ltr',
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
    canonicalPath: '/global-compendium',
    seoTitle: 'Global Compendium (20 Languages) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      "Read Ludo Dethroned 5 Way & 4 Way Two Dice in English: philosophical manifesto, Creator's Letter, 12 canonical rules (5-Way 70 steps & 4-Way/2-Way 57 steps), matrix, and FAQs.",
  },
  {
    code: 'ur',
    hreflang: 'ur',
    htmlLang: 'ur',
    dir: 'ltr',
    name: 'Urdu',
    nativeName: 'Roman Urdu',
    flag: '🇵🇰',
    canonicalPath: '/global-compendium/ur',
    seoTitle: 'Global Compendium (Roman Urdu) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'Ludo Dethroned 5 Way aur 4 Way Two Dice ka mukammal falsafa, Creator ka khat, 12 qanooni rules (Lucky 7, Gul ya Pass, Stack shields) aur FAQs Roman Urdu mein parhein.',
  },
  {
    code: 'hi',
    hreflang: 'hi',
    htmlLang: 'hi',
    dir: 'ltr',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    flag: '🇮🇳',
    canonicalPath: '/global-compendium/hi',
    seoTitle: 'ग्लोबल कम्पेन्डियम (हिन्दी) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'Ludo Dethroned 5 Way और 4 Way Two Dice का पूरा दर्शन, निर्माता का पत्र, 12 आधिकारिक नियम, तुलनात्मक तालिका और अक्सर पूछे जाने वाले प्रश्न हिन्दी में पढ़ें।',
  },
  {
    code: 'ar',
    hreflang: 'ar',
    htmlLang: 'ar',
    dir: 'rtl',
    name: 'Arabic',
    nativeName: 'العربية',
    flag: '🇸🇦',
    canonicalPath: '/global-compendium/ar',
    seoTitle: 'الدليل الشامل (العربية) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'اقرأ الفلسفة الكاملة ورسالة المبتكر والقواعد الـ 12 الرسمية ومصفوفة المقارنة والأسئلة الشائعة للعبة Ludo Dethroned 5 Way & 4 Way Two Dice باللغة العربية.',
  },
  {
    code: 'es',
    hreflang: 'es',
    htmlLang: 'es',
    dir: 'ltr',
    name: 'Spanish',
    nativeName: 'Español',
    flag: '🇪🇸',
    canonicalPath: '/global-compendium/es',
    seoTitle: 'Compendio Global (Español — Ludo y Parchís Dos Dados) | Ludo Dethroned',
    seoDescription:
      'Lee la filosofía completa, las 12 reglas canónicas del Parchís y Ludo con dos dados (4 y 5 jugadores), la carta del creador y FAQ en español.',
  },
  {
    code: 'fr',
    hreflang: 'fr',
    htmlLang: 'fr',
    dir: 'ltr',
    name: 'French',
    nativeName: 'Français',
    flag: '🇫🇷',
    canonicalPath: '/global-compendium/fr',
    seoTitle: 'Compendium Mondial (Français) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'Découvrez la philosophie complète, la lettre du créateur, les 12 règles officielles, le tableau comparatif et la FAQ de Ludo Dethroned 5 Way & 4 Way Two Dice en français.',
  },
  {
    code: 'de',
    hreflang: 'de',
    htmlLang: 'de',
    dir: 'ltr',
    name: 'German',
    nativeName: 'Deutsch',
    flag: '🇩🇪',
    canonicalPath: '/global-compendium/de',
    seoTitle: 'Globales Kompendium (Deutsch) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'Lesen Sie die Philosophie, den Brief des Entwicklers, alle 12 offiziellen Regeln, die Vergleichsmatrix und FAQs von Ludo Dethroned 5 Way & 4 Way Two Dice auf Deutsch.',
  },
  {
    code: 'pt',
    hreflang: 'pt',
    htmlLang: 'pt',
    dir: 'ltr',
    name: 'Portuguese',
    nativeName: 'Português',
    flag: '🇧🇷',
    canonicalPath: '/global-compendium/pt',
    seoTitle: 'Compêndio Global (Português) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'Leia a filosofia completa, a carta do criador, as 12 regras canônicas, a matriz comparativa e as perguntas frequentes de Ludo Dethroned 5 Way & 4 Way Two Dice em português.',
  },
  {
    code: 'ru',
    hreflang: 'ru',
    htmlLang: 'ru',
    dir: 'ltr',
    name: 'Russian',
    nativeName: 'Русский',
    flag: '🇷🇺',
    canonicalPath: '/global-compendium/ru',
    seoTitle: 'Глобальный компендиум (Русский) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'Читайте полную философию, письмо создателя, 12 канонических правил, таблицу сравнений и FAQ игры Ludo Dethroned 5 Way & 4 Way Two Dice на русском языке.',
  },
  {
    code: 'zh',
    hreflang: 'zh',
    htmlLang: 'zh',
    dir: 'ltr',
    name: 'Chinese',
    nativeName: '中文',
    flag: '🇨🇳',
    canonicalPath: '/global-compendium/zh',
    seoTitle: '全球全书 (中文) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      '用中文阅读 Ludo Dethroned 5 Way & 4 Way Two Dice 的完整理念、创作者来信、12 条核心规则、对比矩阵及常见问题解答。',
  },
  {
    code: 'ja',
    hreflang: 'ja',
    htmlLang: 'ja',
    dir: 'ltr',
    name: 'Japanese',
    nativeName: '日本語',
    flag: '🇯🇵',
    canonicalPath: '/global-compendium/ja',
    seoTitle: 'グローバル総覧 (日本語) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'Ludo Dethroned 5 Way & 4 Way Two Dice の哲学、開発者の手紙、12の公式ルール、比較表、よくある質問を日本語でお読みください。',
  },
  {
    code: 'tr',
    hreflang: 'tr',
    htmlLang: 'tr',
    dir: 'ltr',
    name: 'Turkish',
    nativeName: 'Türkçe',
    flag: '🇹🇷',
    canonicalPath: '/global-compendium/tr',
    seoTitle: 'Küresel El Kitabı (Türkçe) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'Ludo Dethroned 5 Way & 4 Way Two Dice felsefesini, geliştirici mektubunu, 12 resmi kuralı, karşılaştırma tablosunu ve SSS bölümünü Türkçe okuyun.',
  },
  {
    code: 'fa',
    hreflang: 'fa',
    htmlLang: 'fa',
    dir: 'rtl',
    name: 'Persian',
    nativeName: 'فارسی',
    flag: '🇮🇷',
    canonicalPath: '/global-compendium/fa',
    seoTitle: 'دانشنامه جامع (فارسی) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'فلسفه کامل، نامه خالق بازی، ۱۲ قانون رسمی، جدول مقایسه و پرسش‌های متداول بازی Ludo Dethroned 5 Way & 4 Way Two Dice را به زبان فارسی بخوانید.',
  },
  {
    code: 'bn',
    hreflang: 'bn',
    htmlLang: 'bn',
    dir: 'ltr',
    name: 'Bengali',
    nativeName: 'বাংলা',
    flag: '🇧🇩',
    canonicalPath: '/global-compendium/bn',
    seoTitle: 'গ্লোবাল কমপেন্ডিয়াম (বাংলা) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'Ludo Dethroned 5 Way & 4 Way Two Dice-এর সম্পূর্ণ দর্শন, নির্মাতার চিঠি, ১২টি মূল নিয়ম, তুলনামূলক ছক এবং প্রশ্নোত্তর বাংলায় পড়ুন।',
  },
  {
    code: 'id',
    hreflang: 'id',
    htmlLang: 'id',
    dir: 'ltr',
    name: 'Indonesian',
    nativeName: 'Bahasa Indonesia',
    flag: '🇮🇩',
    canonicalPath: '/global-compendium/id',
    seoTitle: 'Kompendium Global (Bahasa Indonesia) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'Baca filosofi lengkap, surat kreator, 12 aturan resmi, matriks perbandingan, dan FAQ Ludo Dethroned 5 Way & 4 Way Two Dice dalam Bahasa Indonesia.',
  },
  {
    code: 'vi',
    hreflang: 'vi',
    htmlLang: 'vi',
    dir: 'ltr',
    name: 'Vietnamese',
    nativeName: 'Tiếng Việt',
    flag: '🇻🇳',
    canonicalPath: '/global-compendium/vi',
    seoTitle: 'Cẩm Nang Toàn Cầu (Tiếng Việt) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'Đọc triết lý đầy đủ, thư của tác giả, 12 luật chơi chuẩn, bảng so sánh và câu hỏi thường gặp của Ludo Dethroned 5 Way & 4 Way Two Dice bằng Tiếng Việt.',
  },
  {
    code: 'ko',
    hreflang: 'ko',
    htmlLang: 'ko',
    dir: 'ltr',
    name: 'Korean',
    nativeName: '한국어',
    flag: '🇰🇷',
    canonicalPath: '/global-compendium/ko',
    seoTitle: '글로벌 컴펜디엄 (한국어) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'Ludo Dethroned 5 Way & 4 Way Two Dice의 철학, 개발자의 편지, 12가지 공식 규칙, 비교 표 및 FAQ를 한국어로 읽어보세요.',
  },
  {
    code: 'it',
    hreflang: 'it',
    htmlLang: 'it',
    dir: 'ltr',
    name: 'Italian',
    nativeName: 'Italiano',
    flag: '🇮🇹',
    canonicalPath: '/global-compendium/it',
    seoTitle: 'Compendio Globale (Italiano) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'Leggi la filosofia completa, la lettera del creatore, le 12 regole ufficiali, la matrice comparativa e le FAQ di Ludo Dethroned 5 Way & 4 Way Two Dice in italiano.',
  },
  {
    code: 'ta',
    hreflang: 'ta',
    htmlLang: 'ta',
    dir: 'ltr',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    flag: '🇮🇳',
    canonicalPath: '/global-compendium/ta',
    seoTitle: 'உலகளாவிய தொகுப்பு (தமிழ்) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'Ludo Dethroned 5 Way & 4 Way Two Dice விளையாட்டின் முழு தத்துவம், உருவாக்குநரின் கடிதம், 12 அதிகாரப்பூர்வ விதிகள், ஒப்பீட்டு அட்டவணை மற்றும் கேள்விகளைத் தமிழில் படியுங்கள்.',
  },
  {
    code: 'te',
    hreflang: 'te',
    htmlLang: 'te',
    dir: 'ltr',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    flag: '🇮🇳',
    canonicalPath: '/global-compendium/te',
    seoTitle: 'గ్లోబల్ కాంపెండియం (తెలుగు) | Ludo Dethroned 5 Way & 4 Way Two Dice',
    seoDescription:
      'Ludo Dethroned 5 Way & 4 Way Two Dice పూర్తి తత్వశాస్త్రం, రూపకర్త లేఖ, 12 అధికారిక నియమాలు, పోలిక పట్టిక మరియు ప్రశ్నలను తెలుగులో చదవండి.',
  },
];

export function getCompendiumLocaleMeta(code?: string): CompendiumLocaleMeta | null {
  if (!code) return null;
  const clean = code.toLowerCase().trim();
  return COMPENDIUM_LOCALE_META.find((l) => l.code === clean) ?? null;
}
