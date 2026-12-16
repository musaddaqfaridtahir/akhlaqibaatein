import type { Metadata } from 'next';
import { Language } from '@/data/types';
import {
  getQuoteBySlug,
  getQuoteTitle,
  getQuoteText,
  getQuoteAuthor,
  getQuoteTashreeh,
  getQuoteSource,
  getQuoteTags,
  formatBookRef,
} from '@/data/quotes';
import { getDuroodBySlug } from '@/data/durood';
import { getNaatBySlug } from '@/data/naats';
import { getDuaBySlug } from '@/data/duain';
import { getArticleBySlug } from '@/data/articles';
import { getCategoryBySlug, getCategoryTitle, getCategoryDesc } from '@/data/categories';
import { getCollectionBySlug } from '@/data/collections';

export const BASE_URL = 'https://www.akhlaqibaatein.com';

export function getLocalizedQuotePath(slug: string, lang: Language): string {
  if (lang === 'en') return `/en/quotes/${slug}`;
  if (lang === 'ro') return `/roman/quotes/${slug}`;
  return `/quotes/${slug}`;
}

export function getLocalizedDuroodPath(slug: string, lang: Language): string {
  if (lang === 'en') return `/en/durood/${slug}`;
  if (lang === 'ro') return `/roman/durood/${slug}`;
  return `/durood/${slug}`;
}

export function getLocalizedNaatPath(slug: string, lang: Language): string {
  if (lang === 'en') return `/en/naat/${slug}`;
  if (lang === 'ro') return `/roman/naat/${slug}`;
  return `/naat/${slug}`;
}

export function getLocalizedDuaPath(slug: string, lang: Language): string {
  if (lang === 'en') return `/en/duain/${slug}`;
  if (lang === 'ro') return `/roman/duain/${slug}`;
  return `/duain/${slug}`;
}

export function getLocalizedPath(pathname: string, targetLang: Language): string {
  if (!pathname || pathname === '/' || pathname === '/en' || pathname === '/roman' || pathname === '/ur') {
    if (targetLang === 'en') return '/en';
    if (targetLang === 'ro') return '/roman';
    return '/';
  }

  // 1. Durood detail: /(en|roman)/durood/[slug] or /durood/[slug]
  const duroodDetailMatch = pathname.match(/^\/(?:(?:en|roman|ur)\/)?durood\/([^/?#]+)/i);
  if (duroodDetailMatch) {
    const slug = duroodDetailMatch[1];
    return getLocalizedDuroodPath(slug, targetLang);
  }

  // 2. Durood hub: /(en|roman)/durood or /durood
  if (/^\/(?:(?:en|roman|ur)\/)?durood\/?$/i.test(pathname)) {
    if (targetLang === 'en') return '/en/durood';
    if (targetLang === 'ro') return '/roman/durood';
    return '/durood';
  }

  // 3. Dua detail: /(en|roman)/duain/[slug] or /duain/[slug]
  const duaDetailMatch = pathname.match(/^\/(?:(?:en|roman|ur)\/)?duain\/([^/?#]+)/i);
  if (duaDetailMatch) {
    const slug = duaDetailMatch[1];
    return getLocalizedDuaPath(slug, targetLang);
  }

  // 4. Dua hub: /(en|roman)/duain or /duain
  if (/^\/(?:(?:en|roman|ur)\/)?duain\/?$/i.test(pathname)) {
    if (targetLang === 'en') return '/en/duain';
    if (targetLang === 'ro') return '/roman/duain';
    return '/duain';
  }

  // 5. Naat detail: /(en|roman)/naat/[slug] or /naat/[slug]
  const naatDetailMatch = pathname.match(/^\/(?:(?:en|roman|ur)\/)?naat\/([^/?#]+)/i);
  if (naatDetailMatch) {
    const slug = naatDetailMatch[1];
    return getLocalizedNaatPath(slug, targetLang);
  }

  // 6. Naat hub: /(en|roman)/naat or /naat
  if (/^\/(?:(?:en|roman|ur)\/)?naat\/?$/i.test(pathname)) {
    if (targetLang === 'en') return '/en/naat';
    if (targetLang === 'ro') return '/roman/naat';
    return '/naat';
  }

  // 7. Quote detail: /(en|roman)/quotes/[slug] or /quotes/[slug]
  const quoteMatch = pathname.match(/^\/(?:(?:en|roman|ur)\/)?quotes?\/([^/?#]+)/i);
  if (quoteMatch) {
    const slug = quoteMatch[1];
    return getLocalizedQuotePath(slug, targetLang);
  }

  // Strip existing locale prefix to get base path
  const strippedPath = pathname.replace(/^\/(?:en|roman|ur)(?=\/|$)/, '') || '/';
  if (strippedPath === '/') {
    if (targetLang === 'en') return '/en';
    if (targetLang === 'ro') return '/roman';
    return '/';
  }

  // For general routes (tools, support, articles, etc.)
  if (targetLang === 'en') return `/en${strippedPath}`;
  if (targetLang === 'ro') return `/roman${strippedPath}`;
  return strippedPath;
}

export function getLocalizedQuoteUrl(slug: string, lang: Language): string {
  return `${BASE_URL}${getLocalizedQuotePath(slug, lang)}`;
}

export function getQuoteSlugFromPathname(pathname: string): string | null {
  const match = pathname.match(/^\/(?:(?:en|roman)\/)?quotes?\/([^/?#]+)/i);
  return match ? match[1] : null;
}

export function getRouteLanguageFromPathname(pathname: string): Language | null {
  if (pathname.startsWith('/en/') || pathname === '/en') return 'en';
  if (pathname.startsWith('/roman/') || pathname === '/roman') return 'ro';
  if (pathname.startsWith('/ur/') || pathname === '/ur') return 'ur';
  if (
    pathname.startsWith('/quotes/') ||
    pathname.startsWith('/durood') ||
    pathname.startsWith('/duain') ||
    pathname.startsWith('/naat')
  ) {
    return 'ur';
  }
  return null;
}

export function buildHreflangAlternates(paths: {
  canonical: string;
  ur: string;
  en: string;
  ro?: string;
}): NonNullable<Metadata['alternates']> {
  return {
    canonical: paths.canonical,
    languages: {
      ur: paths.ur,
      en: paths.en,
      ...(paths.ro ? { 'ur-Latn': paths.ro } : {}),
      'x-default': paths.ur,
    },
  };
}

export function buildQuoteMetadata(
  slug: string,
  lang: Language,
  options: { canonicalLang?: Language } = {}
): Metadata {
  const quote = getQuoteBySlug(slug);

  if (!quote) {
    return {
      title: lang === 'en' ? 'Quote Not Found' : 'قول دستیاب نہیں',
    };
  }

  const canonicalLang = options.canonicalLang || lang;
  const quoteTitle = getQuoteTitle(quote, lang);
  const quoteText = getQuoteText(quote, lang);
  const quoteAuthor = getQuoteAuthor(quote, lang);
  const quoteTashreeh = getQuoteTashreeh(quote, lang);
  const cleanSource = formatBookRef(getQuoteSource(quote, lang), quote.category, lang);
  const localizedTags = getQuoteTags(quote, lang);

  const title =
    lang === 'en'
      ? `${quoteTitle || quoteText.slice(0, 56)} — ${quoteAuthor}`
      : lang === 'ro'
      ? `${quoteTitle || quoteText.slice(0, 56)} — ${quoteAuthor}`
      : quoteTitle
      ? `${quoteTitle} — ${quoteAuthor}`
      : `${quoteText.slice(0, 52)}... (${quoteAuthor})`;

  const sourceSuffix = cleanSource ? ` (${cleanSource})` : '';
  const description =
    lang === 'en'
      ? `${quoteText.slice(0, 115)}${sourceSuffix} — ${quoteTashreeh.slice(0, 120)}`
      : lang === 'ro'
      ? `${quoteText.slice(0, 115)}${sourceSuffix} — ${quoteTashreeh.slice(0, 120)}`
      : `${quoteText.slice(0, 105)}${sourceSuffix} | ${quoteTashreeh.slice(0, 110)}`;

  const canonicalUrl = getLocalizedQuoteUrl(quote.slug, canonicalLang);

  return {
    title,
    description,
    keywords: [
      quoteAuthor,
      quote.authorEnglish,
      quote.authorUrdu,
      quote.category,
      ...localizedTags,
      ...quote.tags,
      'AkhlaqiBaatein',
      'Makhzan-e-Akhlaq',
      'Islamic Quotes',
      'Islami Aqwal',
      'Hadith in Urdu and English',
    ],
    openGraph: {
      title,
      description,
      type: 'article',
      locale: lang === 'en' ? 'en_US' : 'ur_PK',
      url: canonicalUrl,
      siteName: 'AkhlaqiBaatein.com',
      images: [
        {
          url: `${BASE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${BASE_URL}/og-image.png`],
    },
    alternates: buildHreflangAlternates({
      canonical: canonicalUrl,
      ur: getLocalizedQuoteUrl(quote.slug, 'ur'),
      ro: getLocalizedQuoteUrl(quote.slug, 'ro'),
      en: getLocalizedQuoteUrl(quote.slug, 'en'),
    }),
  };
}

export function buildDuroodMetadata(slug: string, lang: Language): Metadata {
  const durood = getDuroodBySlug(slug);

  if (!durood) {
    return {
      title: lang === 'en' ? 'Durood Not Found' : lang === 'ro' ? 'Durood Dastyab Nahi' : 'درود شریف دستیاب نہیں',
    };
  }

  const canonicalUrl = `${BASE_URL}${getLocalizedDuroodPath(durood.slug, lang)}`;

  const duroodTitleOverrides: Record<string, { ur: string; ro: string; en: string }> = {
    'durood-e-jumma-khas': {
      ur: 'جمعہ کا 80 مرتبہ درود شریف مکمل — اردو ترجمہ، فضیلت و PDF',
      ro: 'Jumma Durood 80 Times Full — Arabic, Urdu Translation & PDF',
      en: 'Jumma Durood 80 Times (Friday Salawat) — Arabic, English & PDF',
    },
    'durood-e-muqaddas': {
      ur: 'درودِ مقدس مکمل — عربی متن، اردو ترجمہ، فضیلت اور فری PDF',
      ro: 'Darood e Muqaddas Full — Arabic Text, Urdu Translation & PDF',
      en: 'Durood-e-Muqaddas Full — Arabic Text, English Translation & PDF',
    },
    'salat-al-tanjina': {
      ur: 'درودِ تنجینا مکمل — عربی، اردو ترجمہ، فضیلت اور فری PDF',
      ro: 'Darood e Tanjeena Full — Arabic, Urdu Translation & Free PDF',
      en: 'Salat al-Tanjina (Durood Tanjeena) Full — Arabic, English & PDF',
    },
    'durood-ghousia': {
      ur: 'درودِ غوثیہ شریف مکمل — عربی متن، اردو ترجمہ و فری PDF',
      ro: 'Darood e Ghousia Full — Arabic, Urdu Translation & Free PDF',
      en: 'Durood-e-Ghousia Full — Arabic Text, English Translation & PDF',
    },
    'durood-e-khizri': {
      ur: 'درودِ خضری مکمل — عربی، اردو ترجمہ، فضیلت اور فری PDF',
      ro: 'Darood e Khizri Full — Arabic, Urdu Translation & Free PDF',
      en: 'Durood-e-Khizri Full — Arabic Text, English Translation & PDF',
    },
  };

  const customTitle = duroodTitleOverrides[durood.slug];
  const title = customTitle
    ? customTitle[lang]
    : lang === 'en'
    ? `${durood.title.en} Full — Arabic Text, Translation & PDF`
    : lang === 'ro'
    ? `${durood.title.ro} Full — Urdu Translation, Fazilat & PDF`
    : `${durood.title.ur} مکمل — اردو ترجمہ، فضیلت اور فری PDF`;

  const description =
    lang === 'en'
      ? `Read ${durood.title.en} (${durood.title.ro}) full Arabic text with English & Urdu translation, benefits, free A4 PDF download & live online Tasbeeh counter.`
      : lang === 'ro'
      ? `${durood.title.ro} full Arabic text, aasan Urdu/Roman tarjuma, fazilat, free printable PDF download aur online Tasbeeh counter ke sath parhein.`
      : `${durood.title.ur} (${durood.title.ro}) مکمل اعراب شدہ عربی متن، اردو ترجمہ، فضیلت، فری A4 PDF ڈاؤن لوڈ اور آن لائن تسبیح کاؤنٹر کے ساتھ پڑھیں۔`;

  const keywords =
    lang === 'en'
      ? [
          durood.title.en,
          durood.title.ro,
          'Durood Sharif in English',
          'Salawat on Prophet Muhammad',
          'Benefits of Durood',
          'Online Tasbeeh Counter',
          ...durood.seoKeywords,
        ]
      : lang === 'ro'
      ? [
          durood.title.ro,
          durood.title.ur,
          'Durood sharif Roman Urdu',
          'Durood ki fazilat',
          'Durood o Salam roman',
          'Online Tasbeeh counter',
          ...durood.seoKeywords,
        ]
      : [
          durood.title.ur,
          durood.title.ro,
          durood.title.en,
          'درود شریف اردو ترجمہ',
          'درود پاک کی فضیلت',
          'آن لائن تسبیح کاؤنٹر',
          ...durood.seoKeywords,
        ];

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      type: 'article',
      locale: lang === 'en' ? 'en_US' : 'ur_PK',
      url: canonicalUrl,
      siteName: 'AkhlaqiBaatein.com',
      images: [
        {
          url: `${BASE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${BASE_URL}/og-image.png`],
    },
    alternates: buildHreflangAlternates({
      canonical: canonicalUrl,
      ur: `${BASE_URL}/durood/${durood.slug}`,
      ro: `${BASE_URL}/roman/durood/${durood.slug}`,
      en: `${BASE_URL}/en/durood/${durood.slug}`,
    }),
  };
}

export function buildNaatMetadata(slug: string, lang: Language): Metadata {
  const naat = getNaatBySlug(slug);

  if (!naat) {
    return {
      title: lang === 'en' ? 'Naat Not Found' : lang === 'ro' ? 'Naat Dastyab Nahi' : 'نعت دستیاب نہیں',
    };
  }

  const canonicalUrl = `${BASE_URL}${getLocalizedNaatPath(naat.slug, lang)}`;

  const title =
    lang === 'en'
      ? `${naat.title.ro} Lyrics & Meaning — ${naat.poet.en}`
      : lang === 'ro'
      ? `${naat.title.ro} Full Lyrics & Tashreeh`
      : `${naat.title.ur} — مکمل اشعار، لغت اور تشریح`;

  const description =
    lang === 'en'
      ? `Read full lyrics of ${naat.title.ro} by ${naat.poet.en} (${naat.sourceBook.en}) with verified Urdu verses, Roman transliteration, and English meaning.`
      : lang === 'ro'
      ? `${naat.title.ro} full Naat lyrics (${naat.poet.ro}) — mukammal ashaar, aasan Urdu o Roman tashreeh aur mushkil alfaaz ke maani.`
      : `${naat.title.ur} (${naat.poet.ur}) — مکمل مستند اشعار، مشکل الفاظ کی فرہنگ اور دلنشین تشریح آن لائن پڑھیں۔`;

  const keywords =
    lang === 'en'
      ? [
          naat.title.en,
          naat.title.ro,
          naat.poet.en,
          naat.sourceBook.en,
          'Naat Sharif lyrics English',
          'Islamic Devotional Poetry',
          ...naat.seoKeywords,
        ]
      : lang === 'ro'
      ? [
          naat.title.ro,
          naat.title.ur,
          naat.poet.ro,
          naat.sourceBook.ro,
          'Naat lyrics Roman Urdu',
          'Kalam e Raza Roman',
          ...naat.seoKeywords,
        ]
      : [
          naat.title.ur,
          naat.title.ro,
          naat.poet.ur,
          naat.sourceBook.ur,
          'نعت شریف اردو اشعار',
          'کلام رضا تشریح',
          ...naat.seoKeywords,
        ];

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      type: 'article',
      locale: lang === 'en' ? 'en_US' : 'ur_PK',
      url: canonicalUrl,
      siteName: 'AkhlaqiBaatein.com',
      images: [
        {
          url: `${BASE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${BASE_URL}/og-image.png`],
    },
    alternates: buildHreflangAlternates({
      canonical: canonicalUrl,
      ur: `${BASE_URL}/naat/${naat.slug}`,
      ro: `${BASE_URL}/roman/naat/${naat.slug}`,
      en: `${BASE_URL}/en/naat/${naat.slug}`,
    }),
  };
}

export function buildDuaMetadata(slug: string, lang: Language): Metadata {
  const dua = getDuaBySlug(slug);

  if (!dua) {
    return {
      title: lang === 'en' ? 'Dua Not Found' : lang === 'ro' ? 'Dua Dastyab Nahi' : 'دعا دستیاب نہیں',
    };
  }

  const canonicalUrl = `${BASE_URL}${getLocalizedDuaPath(dua.slug, lang)}`;

  const duaTitleOverrides: Record<string, { ur: string; ro: string; en: string }> = {
    'sone-aur-uthne-ki-masnoon-dua': {
      ur: 'سونے اور نیند سے اٹھنے کی مسنون دعا — عربی، ترجمہ و PDF',
      ro: 'Sone Aur Uthne Ki Dua — Arabic Text, Urdu Tarjuma & PDF',
      en: 'Dua Before Sleeping & Waking Up — Arabic, Translation & PDF',
    },
    'neend-na-aane-aur-be-khwabi-ki-dua': {
      ur: 'نیند نہ آنے اور بے خوابی کی مسنون دعا — عربی، ترجمہ و PDF',
      ro: 'Neend Na Aane Ki Dua — Arabic, Urdu Translation & Free PDF',
      en: 'Dua for Insomnia & Peaceful Sleep — Arabic, English & PDF',
    },
    'nazar-e-bad-se-hifazat-ki-dua': {
      ur: 'نظرِ بد سے حفاظت کی مسنون دعا — عربی، اردو ترجمہ و PDF',
      ro: 'Nazar e Bad Se Hifazat Ki Dua — Arabic, Urdu Tarjuma & PDF',
      en: 'Dua for Protection from Evil Eye (Nazar) — Arabic & PDF',
    },
    'bimari-aur-dard-se-shifa-ki-dua': {
      ur: 'بیماری اور درد سے شفا کی مسنون دعا — عربی، ترجمہ و PDF',
      ro: 'Bimari Se Shifa Ki Dua — Arabic, Urdu Translation & PDF',
      en: 'Dua for Sick Person & Shifa (Healing) — Arabic, English & PDF',
    },
    'dua-e-qunoot': {
      ur: 'دعائے قنوت (نمازِ وتر) مکمل — عربی، اردو ترجمہ و PDF',
      ro: 'Dua e Qunoot Full — Arabic, Roman & Urdu Translation PDF',
      en: 'Dua-e-Qunoot for Witr Prayer — Full Arabic, English & PDF',
    },
  };

  const customDuaTitle = duaTitleOverrides[dua.slug];
  const title = customDuaTitle
    ? customDuaTitle[lang]
    : lang === 'en'
    ? `${dua.title.en} — Full Arabic, Translation & PDF`
    : lang === 'ro'
    ? `${dua.title.ro} — Arabic, Urdu Tarjuma & Free PDF`
    : `${dua.title.ur} — مکمل عربی متن، اردو ترجمہ و PDF`;

  const description =
    lang === 'en'
      ? `Read ${dua.title.en} (${dua.title.ro}) with full vowelized Arabic text, authentic reference, English & Urdu translation, free PDF & live Tasbeeh counter.`
      : lang === 'ro'
      ? `${dua.title.ro} full Arabic text, sahih hawala, aasan Urdu/Roman tarjuma, free printable PDF download aur online Tasbeeh counter ke sath parhein.`
      : `${dua.title.ur} (${dua.title.ro}) مکمل اعراب شدہ عربی متن، مستند حوالہ، اردو ترجمہ، فری PDF ڈاؤن لوڈ اور آن لائن تسبیح کاؤنٹر کے ساتھ۔`;

  const keywords =
    lang === 'en'
      ? [
          dua.title.en,
          dua.title.ro,
          'Masnoon Duain in English',
          'Daily Islamic Supplications',
          'Prophetic Duas with translation',
          'Online Tasbeeh Counter',
          ...dua.seoKeywords,
        ]
      : lang === 'ro'
      ? [
          dua.title.ro,
          dua.title.ur,
          'Masnoon duain Roman Urdu',
          'Dua ki fazilat',
          'Islamic Duas in Roman',
          'Online Tasbeeh counter',
          ...dua.seoKeywords,
        ]
      : [
          dua.title.ur,
          dua.title.ro,
          'مسنون دعائیں اردو ترجمہ',
          'قرآنی دعائیں',
          'احادیث کی دعائیں',
          'آن لائن تسبیح کاؤنٹر',
          ...dua.seoKeywords,
        ];

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      type: 'article',
      locale: lang === 'en' ? 'en_US' : 'ur_PK',
      url: canonicalUrl,
      siteName: 'AkhlaqiBaatein.com',
      images: [
        {
          url: `${BASE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${BASE_URL}/og-image.png`],
    },
    alternates: buildHreflangAlternates({
      canonical: canonicalUrl,
      ur: `${BASE_URL}/duain/${dua.slug}`,
      ro: `${BASE_URL}/roman/duain/${dua.slug}`,
      en: `${BASE_URL}/en/duain/${dua.slug}`,
    }),
  };
}

export function buildArticleMetadata(slug: string, lang: Language): Metadata {
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: lang === 'en' ? 'Article Not Found' : lang === 'ro' ? 'Mazmoon Dastyab Nahi' : 'مضمون دستیاب نہیں',
    };
  }

  const localizedPath =
    lang === 'en'
      ? `/en/articles/${article.slug}`
      : lang === 'ro'
      ? `/roman/articles/${article.slug}`
      : `/articles/${article.slug}`;
  const canonicalUrl = `${BASE_URL}${localizedPath}`;

  const title =
    lang === 'en'
      ? `${article.titleEnglish || article.titleRoman}`
      : lang === 'ro'
      ? `${article.titleRoman}`
      : `${article.titleUrdu}`;

  const description =
    lang === 'en'
      ? `${article.summaryEnglish || article.summaryRoman}`.slice(0, 160)
      : lang === 'ro'
      ? `${article.summaryRoman}`.slice(0, 160)
      : `${article.summaryUrdu}`.slice(0, 160);

  return {
    title,
    description,
    keywords: [
      article.titleUrdu,
      article.titleRoman,
      article.titleEnglish,
      article.category,
      ...article.tags,
      ...(article.category === 'hikayat-e-rumi'
        ? ['Hikayat-e-Rumi in Urdu', 'Masnavi Maulana Rumi']
        : ['Authentic Hadith in Urdu', 'Islamic Teachings']),
      'Islamic Articles',
      'AkhlaqiBaatein.com',
    ],
    openGraph: {
      title: lang === 'en' ? (article.titleEnglish || article.titleRoman) : lang === 'ro' ? article.titleRoman : article.titleUrdu,
      description,
      type: 'article',
      url: canonicalUrl,
      publishedTime: article.publishedAt,
      images: [
        {
          url: `${BASE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: lang === 'en' ? (article.titleEnglish || article.titleRoman) : lang === 'ro' ? article.titleRoman : article.titleUrdu,
      description,
      images: [`${BASE_URL}/og-image.png`],
    },
    alternates: buildHreflangAlternates({
      canonical: canonicalUrl,
      ur: `${BASE_URL}/articles/${article.slug}`,
      ro: `${BASE_URL}/roman/articles/${article.slug}`,
      en: `${BASE_URL}/en/articles/${article.slug}`,
    }),
  };
}

export function buildCategoryMetadata(slug: string, lang: Language): Metadata {
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: lang === 'en' ? 'Category Not Found' : lang === 'ro' ? 'Category Dastyab Nahi' : 'کیٹیگری دستیاب نہیں',
    };
  }

  const localizedPath =
    lang === 'en'
      ? `/en/category/${category.slug}`
      : lang === 'ro'
      ? `/roman/category/${category.slug}`
      : `/category/${category.slug}`;
  const canonicalUrl = `${BASE_URL}${localizedPath}`;

  const title =
    lang === 'en'
      ? `${category.titleEnglish} (${category.titleRoman}) — Islamic Quotes & Wisdom`
      : lang === 'ro'
      ? `${category.titleRoman} (${category.titleUrdu}) — Islami Aqwal o Hadith`
      : `${category.titleUrdu} (${category.titleRoman}) — ${category.titleEnglish}`;

  const description =
    lang === 'en'
      ? `${category.descriptionEnglish || category.descriptionRoman}`.slice(0, 160)
      : lang === 'ro'
      ? `${category.descriptionRoman}`.slice(0, 160)
      : `${category.descriptionUrdu}`.slice(0, 160);

  return {
    title,
    description,
    keywords: [
      category.titleUrdu,
      category.titleRoman,
      category.titleEnglish,
      `${category.titleEnglish} quotes`,
      `${category.titleRoman} Urdu quotes`,
      'AkhlaqiBaatein.com',
    ],
    openGraph: {
      title,
      description,
      type: 'website',
      url: canonicalUrl,
      images: [
        {
          url: `${BASE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${BASE_URL}/og-image.png`],
    },
    alternates: buildHreflangAlternates({
      canonical: canonicalUrl,
      ur: `${BASE_URL}/category/${category.slug}`,
      ro: `${BASE_URL}/roman/category/${category.slug}`,
      en: `${BASE_URL}/en/category/${category.slug}`,
    }),
  };
}

export function buildCollectionMetadata(slug: string, lang: Language): Metadata {
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    return {
      title: lang === 'en' ? 'Collection Not Found' : lang === 'ro' ? 'Collection Dastyab Nahi' : 'مجموعہ دستیاب نہیں',
    };
  }

  const localizedPath =
    lang === 'en'
      ? `/en/collections/${collection.slug}`
      : lang === 'ro'
      ? `/roman/collections/${collection.slug}`
      : `/collections/${collection.slug}`;
  const canonicalUrl = `${BASE_URL}${localizedPath}`;

  const title =
    lang === 'en'
      ? `${collection.titleEnglish} — Curated Islamic Quotes & Sayings`
      : lang === 'ro'
      ? `${collection.titleRoman} — Islami Aqwal Collection`
      : collection.metaTitle;

  const description = collection.metaDescription;

  return {
    title,
    description,
    keywords: collection.keywords,
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'website',
      images: [
        {
          url: `${BASE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${BASE_URL}/og-image.png`],
    },
    alternates: buildHreflangAlternates({
      canonical: canonicalUrl,
      ur: `${BASE_URL}/collections/${collection.slug}`,
      ro: `${BASE_URL}/roman/collections/${collection.slug}`,
      en: `${BASE_URL}/en/collections/${collection.slug}`,
    }),
  };
}

export function buildStaticPageMetadata({
  path,
  lang,
  title,
  description,
  keywords = [],
}: {
  path: string;
  lang: Language;
  title: string;
  description: string;
  keywords?: string[];
}): Metadata {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const localizedPath =
    lang === 'en' ? `/en${cleanPath}` : lang === 'ro' ? `/roman${cleanPath}` : cleanPath;
  const canonicalUrl = `${BASE_URL}${localizedPath}`;

  return {
    title,
    description,
    keywords: [
      ...keywords,
      'AkhlaqiBaatein.com',
      'Islamic Moral Wisdom',
    ],
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'website',
      images: [
        {
          url: `${BASE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${BASE_URL}/og-image.png`],
    },
    alternates: buildHreflangAlternates({
      canonical: canonicalUrl,
      ur: `${BASE_URL}${cleanPath}`,
      ro: `${BASE_URL}/roman${cleanPath}`,
      en: `${BASE_URL}/en${cleanPath}`,
    }),
  };
}
