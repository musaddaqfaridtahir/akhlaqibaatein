import type { Metadata } from 'next';
import type { Language } from './types';
import { BASE_URL, buildHreflangAlternates } from '@/lib/quoteSeo';

export interface NamazSeoCity {
  slug: string;
  nameUr: string;
  nameRo: string;
  nameEn: string;
  countryUr: string;
  countryRo: string;
  countryEn: string;
  lat: number;
  lng: number;
  tz: number;
  defaultMethod: 'Karachi' | 'MWL' | 'ISNA';
  defaultAsr: 'Hanafi' | 'Shafii';
}

export const NAMAZ_SEO_CITIES: NamazSeoCity[] = [
  {
    slug: 'lahore',
    nameUr: 'لاہور',
    nameRo: 'Lahore',
    nameEn: 'Lahore',
    countryUr: 'پاکستان',
    countryRo: 'Pakistan',
    countryEn: 'Pakistan',
    lat: 31.5204,
    lng: 74.3587,
    tz: 5,
    defaultMethod: 'Karachi',
    defaultAsr: 'Hanafi',
  },
  {
    slug: 'karachi',
    nameUr: 'کراچی',
    nameRo: 'Karachi',
    nameEn: 'Karachi',
    countryUr: 'پاکستان',
    countryRo: 'Pakistan',
    countryEn: 'Pakistan',
    lat: 24.8607,
    lng: 67.0011,
    tz: 5,
    defaultMethod: 'Karachi',
    defaultAsr: 'Hanafi',
  },
  {
    slug: 'islamabad',
    nameUr: 'اسلام آباد',
    nameRo: 'Islamabad',
    nameEn: 'Islamabad',
    countryUr: 'پاکستان',
    countryRo: 'Pakistan',
    countryEn: 'Pakistan',
    lat: 33.6844,
    lng: 73.0479,
    tz: 5,
    defaultMethod: 'Karachi',
    defaultAsr: 'Hanafi',
  },
  {
    slug: 'faisalabad',
    nameUr: 'فیصل آباد',
    nameRo: 'Faisalabad',
    nameEn: 'Faisalabad',
    countryUr: 'پاکستان',
    countryRo: 'Pakistan',
    countryEn: 'Pakistan',
    lat: 31.4504,
    lng: 73.135,
    tz: 5,
    defaultMethod: 'Karachi',
    defaultAsr: 'Hanafi',
  },
  {
    slug: 'multan',
    nameUr: 'ملتان',
    nameRo: 'Multan',
    nameEn: 'Multan',
    countryUr: 'پاکستان',
    countryRo: 'Pakistan',
    countryEn: 'Pakistan',
    lat: 30.1575,
    lng: 71.5249,
    tz: 5,
    defaultMethod: 'Karachi',
    defaultAsr: 'Hanafi',
  },
  {
    slug: 'delhi',
    nameUr: 'دہلی',
    nameRo: 'Delhi',
    nameEn: 'New Delhi',
    countryUr: 'بھارت',
    countryRo: 'India',
    countryEn: 'India',
    lat: 28.6139,
    lng: 77.209,
    tz: 5.5,
    defaultMethod: 'Karachi',
    defaultAsr: 'Hanafi',
  },
  {
    slug: 'mumbai',
    nameUr: 'ممبئی',
    nameRo: 'Mumbai',
    nameEn: 'Mumbai',
    countryUr: 'بھارت',
    countryRo: 'India',
    countryEn: 'India',
    lat: 19.076,
    lng: 72.8777,
    tz: 5.5,
    defaultMethod: 'Karachi',
    defaultAsr: 'Hanafi',
  },
  {
    slug: 'london',
    nameUr: 'لندن',
    nameRo: 'London',
    nameEn: 'London',
    countryUr: 'برطانیہ',
    countryRo: 'UK',
    countryEn: 'United Kingdom',
    lat: 51.5074,
    lng: -0.1278,
    tz: 0,
    defaultMethod: 'MWL',
    defaultAsr: 'Hanafi',
  },
  {
    slug: 'riyadh',
    nameUr: 'ریاض',
    nameRo: 'Riyadh',
    nameEn: 'Riyadh',
    countryUr: 'سعودی عرب',
    countryRo: 'Saudi Arabia',
    countryEn: 'Saudi Arabia',
    lat: 24.7136,
    lng: 46.6753,
    tz: 3,
    defaultMethod: 'MWL',
    defaultAsr: 'Shafii',
  },
  {
    slug: 'makkah',
    nameUr: 'مکہ مکرمہ',
    nameRo: 'Makkah',
    nameEn: 'Makkah',
    countryUr: 'سعودی عرب',
    countryRo: 'Saudi Arabia',
    countryEn: 'Saudi Arabia',
    lat: 21.3891,
    lng: 39.8579,
    tz: 3,
    defaultMethod: 'MWL',
    defaultAsr: 'Shafii',
  },
  {
    slug: 'dubai',
    nameUr: 'دبئی',
    nameRo: 'Dubai',
    nameEn: 'Dubai',
    countryUr: 'متحدہ عرب امارات',
    countryRo: 'UAE',
    countryEn: 'UAE',
    lat: 25.2048,
    lng: 55.2708,
    tz: 4,
    defaultMethod: 'MWL',
    defaultAsr: 'Shafii',
  },
  {
    slug: 'toronto',
    nameUr: 'ٹورنٹو',
    nameRo: 'Toronto',
    nameEn: 'Toronto',
    countryUr: 'کینیڈا',
    countryRo: 'Canada',
    countryEn: 'Canada',
    lat: 43.6532,
    lng: -79.3832,
    tz: -5,
    defaultMethod: 'ISNA',
    defaultAsr: 'Hanafi',
  },
];

export function getNamazCityBySlug(slug: string): NamazSeoCity | undefined {
  return NAMAZ_SEO_CITIES.find((c) => c.slug === slug.toLowerCase());
}

export function buildNamazCityMetadata(slug: string, lang: Language): Metadata {
  const city = getNamazCityBySlug(slug);
  if (!city) {
    return {
      title: lang === 'en' ? 'City Prayer Times Not Found' : 'شہر کے اوقات دستیاب نہیں',
    };
  }

  const basePath = `/tools/namaz-timings/${city.slug}`;
  const localizedPath =
    lang === 'en' ? `/en${basePath}` : lang === 'ro' ? `/roman${basePath}` : basePath;
  const canonicalUrl = `${BASE_URL}${localizedPath}`;

  const title =
    lang === 'en'
      ? `${city.nameEn} Prayer Times Today (Fajr to Isha) — Live Countdown`
      : lang === 'ro'
      ? `${city.nameRo} Namaz Timings Today — Fajr, Zuhr, Asr, Maghrib, Isha`
      : `${city.nameUr} نماز کے اوقات آج — فجر، ظہر، عصر، مغرب اور عشاء ٹائم`;

  const description =
    lang === 'en'
      ? `Check today's accurate ${city.nameEn}, ${city.countryEn} Islamic prayer times (Fajr, Sunrise, Zuhr, Asr, Maghrib, Isha) with Hanafi/Shafi'i toggle & live next Salah countdown.`
      : lang === 'ro'
      ? `Aaj ke durust ${city.nameRo} (${city.countryRo}) namaz ke auqat — Fajr, Ishraq, Zuhr, Asr (Hanafi/Shafi'i), Maghrib aur Isha time live countdown ke sath.`
      : `${city.nameUr} (${city.countryUr}) میں آج کے مستند نماز کے اوقات: فجر، طلوعِ آفتاب، ظہر، عصر (حنفی و شافعی)، مغرب اور عشاء کا درست ٹائم اور لائیو کاؤنٹ ڈاؤن۔`;

  return {
    title,
    description,
    keywords: [
      `${city.nameEn} prayer times today`,
      `${city.nameRo} namaz time today`,
      `${city.nameRo} fajr maghrib time`,
      `${city.nameUr} نماز کے اوقات`,
      `${city.nameUr} آج کی نماز کا وقت`,
      'Hanafi prayer times',
      'AkhlaqiBaatein.com',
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
      ur: `${BASE_URL}${basePath}`,
      ro: `${BASE_URL}/roman${basePath}`,
      en: `${BASE_URL}/en${basePath}`,
    }),
  };
}

export function getNamazCityFaqs(city: NamazSeoCity, lang: Language) {
  if (lang === 'en') {
    return [
      {
        question: `How are ${city.nameEn} prayer times calculated?`,
        answer: `${city.nameEn} (${city.countryEn}) daily prayer times are computed using astronomical solar angles with Karachi University, Muslim World League (MWL), and ISNA presets, plus a Hanafi and Shafi'i Asr juristic switch.`,
      },
      {
        question: `Does ${city.nameEn} timetable include Hanafi Asr timing?`,
        answer: `Yes. You can switch instantly between Hanafi (Mithl-e-Sani) and Shafi'i/Maliki/Hanbali (Mithl-e-Awwal) Asr calculation for ${city.nameEn} using the toggle above.`,
      },
      {
        question: `What are the Makruh (disliked) prayer times in ${city.nameEn}?`,
        answer: `Avoid voluntary prayers during the three Makruh windows: right at sunrise (~15 mins), at solar noon (Zawal, ~10 mins before Zuhr), and right before sunset.`,
      },
    ];
  }
  if (lang === 'ro') {
    return [
      {
        question: `${city.nameRo} ke namaz timings kis tareeqay se calculate kiye gaye hain?`,
        answer: `${city.nameRo} (${city.countryRo}) ke rozana auqat-e-namaz Karachi University, MWL aur ISNA standard astronomical calculation par mabni hain aur aap Hanafi ya Shafi'i Asr select kar sakte hain.`,
      },
      {
        question: `Kya ${city.nameRo} mein Hanafi Asr ka sahi waqt milta hai?`,
        answer: `Ji haan! Oopar maujood toggle se aap ${city.nameRo} ke liye Hanafi aur Shafi'i dono tareeqon ke Asr ke auqat foran dekh sakte hain.`,
      },
      {
        question: `Namaz ke Makruh auqat kab hote hain?`,
        answer: `Tulu-e-Aftab (suraj nikalte waqt 15 minute), Zawal (Zuhr se 10 minute pehle), aur Ghuroob-e-Aftab se theek pehle nawafil parhna makruh hai.`,
      },
    ];
  }
  return [
    {
      question: `${city.nameUr} میں نماز کے اوقات کس طریقے سے حساب کیے جاتے ہیں؟`,
      answer: `${city.nameUr} (${city.countryUr}) کے روزانہ اوقاتِ نماز جامعہ علومِ اسلامیہ کراچی، رابطہ عالمِ اسلامی (MWL) اور ISNA کے مستند فلکیاتی اصولوں کے تحت مرتب کیے گئے ہیں۔`,
    },
    {
      question: `کیا ${city.nameUr} کے لیے حنفی اور شافعی عصر کا الگ وقت دستیاب ہے؟`,
      answer: `جی ہاں! اوپر موجود بٹن کے ذریعے آپ ${city.nameUr} کے لیے فقہ حنفی (مثلِ ثانی) اور شافعی (مثلِ اول) عصر کا وقت فوراً تبدیل کر کے دیکھ سکتے ہیں۔`,
    },
    {
      question: `مکروہ اوقاتِ نماز کون سے ہیں؟`,
      answer: `طلوعِ آفتاب کے وقت تقریباً ۱۵ منٹ، زوالِ شمس (ظہر سے تقریباً ۱۰ منٹ پہلے)، اور غروبِ آفتاب کے وقت نوافل پڑھنا مکروہ ہے۔`,
    },
  ];
}
