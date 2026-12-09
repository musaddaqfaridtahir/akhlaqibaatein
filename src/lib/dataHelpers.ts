import type { Article, Language, Quote } from '@/data/types';

export type ArticleSummary = Pick<
  Article,
  | 'id'
  | 'slug'
  | 'titleUrdu'
  | 'titleRoman'
  | 'titleEnglish'
  | 'category'
  | 'author'
  | 'authorUrdu'
  | 'authorEnglish'
  | 'authorName'
  | 'reviewerName'
  | 'readTime'
  | 'readTimeUrdu'
  | 'readTimeEnglish'
  | 'publishedAt'
  | 'summaryUrdu'
  | 'summaryRoman'
  | 'summaryEnglish'
  | 'tags'
>;

export function toArticleSummary(art: Article): ArticleSummary {
  return {
    id: art.id,
    slug: art.slug,
    titleUrdu: art.titleUrdu,
    titleRoman: art.titleRoman,
    titleEnglish: art.titleEnglish,
    category: art.category,
    author: art.author,
    authorUrdu: art.authorUrdu,
    authorEnglish: art.authorEnglish,
    authorName: art.authorName,
    reviewerName: art.reviewerName,
    readTime: art.readTime,
    readTimeUrdu: art.readTimeUrdu,
    readTimeEnglish: art.readTimeEnglish,
    publishedAt: art.publishedAt,
    summaryUrdu: art.summaryUrdu,
    summaryRoman: art.summaryRoman,
    summaryEnglish: art.summaryEnglish,
    tags: art.tags,
  };
}

export function getArticleTitle(
  art: Pick<Article, 'titleUrdu' | 'titleRoman' | 'titleEnglish'>,
  lang: Language
): string {
  if (lang === 'ur') return art.titleUrdu;
  if (lang === 'en') return art.titleEnglish;
  return art.titleRoman;
}

export function getArticleSummary(
  art: Pick<Article, 'summaryUrdu' | 'summaryRoman' | 'summaryEnglish'>,
  lang: Language
): string {
  if (lang === 'ur') return art.summaryUrdu;
  if (lang === 'en') return art.summaryEnglish;
  return art.summaryRoman;
}

export function getArticleAuthor(
  art: Pick<Article, 'author' | 'authorUrdu' | 'authorEnglish'>,
  lang: Language
): string {
  if (lang === 'ur') return art.authorUrdu;
  if (lang === 'en') return art.authorEnglish;
  return art.author;
}

export function getArticleReadTime(
  art: Pick<Article, 'readTime' | 'readTimeUrdu' | 'readTimeEnglish'>,
  lang: Language
): string {
  if (lang === 'ur') return art.readTimeUrdu;
  if (lang === 'en') return art.readTimeEnglish;
  return art.readTime;
}

const URDU_BOOK_NAME_MAP: Array<[RegExp, string]> = [
  [/Sahih\s+Bukhari/gi, 'صحیح بخاری'],
  [/Sahih\s+Muslim/gi, 'صحیح مسلم'],
  [/Shamail\s+(?:al-)?Tirmidhi/gi, 'شمائلِ ترمذی'],
  [/Sunan\s+(?:al-)?Tirmidhi/gi, 'جامع ترمذی'],
  [/Sunan\s+Abi\s+Dawud/gi, 'سنن ابو داؤد'],
  [/Sunan\s+Ibn\s+Majah/gi, 'سنن ابن ماجہ'],
  [/Sunan\s+(?:an-)?Nasai/gi, 'سنن نسائی'],
  [/Al-Adab\s+Al-Mufrad/gi, 'الادب المفرد'],
  [/Al-Mu'?jam\s+Al-Awsat/gi, 'المعجم الاوسط'],
  [/(?:Al-)?Mustadrak\s+(?:al-)?Hakim/gi, 'مستدرک حاکم'],
  [/Hilyat\s+al-Awliya\s*\(Ibn\s+Mas'?ud\)/gi, 'حلیۃ الاولیاء (حضرت ابنِ مسعودؓ)'],
  [/Hilyat\s+al-Awliya/gi, 'حلیۃ الاولیاء'],
  [/Seerat-un-Nabi\s*ﷺ/gi, 'سیرت النبی ﷺ'],
  [/Chahal\s+Hadith/gi, 'چَہل حدیث'],
  [/Hadaiq-e-Bakhshish\s*\(Imam\s+Ahmad\s+Raza\s+Khan\)/gi, 'حدائقِ بخشش (امام احمد رضا خانؒ)'],
  [/Hadaiq-e-Bakhshish/gi, 'حدائقِ بخشش'],
  [/Kulliyat-e-Iqbal\s*\(Jawab-e-Shikwa\)/gi, 'کلیاتِ اقبالؒ (جوابِ شکوہ)'],
  [/Kulliyat-e-Iqbal\s*\(Bal-e-Jibril\)/gi, 'کلیاتِ اقبالؒ (بالِ جبریل)'],
  [/Kulliyat-e-Iqbal\s*\(Bang-e-Dara\)/gi, 'کلیاتِ اقبالؒ (بانگِ درا)'],
  [/Kulliyat-e-Iqbal/gi, 'کلیاتِ اقبالؒ'],
  [/Musaddas-e-Hali\s*\(Maulana\s+Altaf\s+Hussain\s+Hali\)/gi, 'مسدسِ حالیؒ (مولانا الطاف حسین حالیؒ)'],
  [/Baharistan\s*\(Maulana\s+Zafar\s+Ali\s+Khan\)/gi, 'بہارستان (مولانا ظفر علی خانؒ)'],
  [/Surah\s+Aal-e-Imran/gi, 'سورۃ آلِ عمران'],
  [/Surah\s+Ad-Duha/gi, 'سورۃ الضحیٰ'],
  [/Surah\s+Al-A'?raf/gi, 'سورۃ الاعراف'],
  [/Surah\s+Al-Ahzab/gi, 'سورۃ الاحزاب'],
  [/Surah\s+Al-An'?am/gi, 'سورۃ الانعام'],
  [/Surah\s+Al-Ankabut/gi, 'سورۃ العنکبوت'],
  [/Surah\s+Al-Asr/gi, 'سورۃ العصر'],
  [/Surah\s+Al-Baqarah/gi, 'سورۃ البقرہ'],
  [/Surah\s+Al-Furqan/gi, 'سورۃ الفرقان'],
  [/Surah\s+Al-Hashr/gi, 'سورۃ الحشر'],
  [/Surah\s+Al-Hujurat/gi, 'سورۃ الحجرات'],
  [/Surah\s+Al-Insan/gi, 'سورۃ الانسان'],
  [/Surah\s+Al-Isra/gi, 'سورۃ بنی اسرائیل'],
  [/Surah\s+Al-Jumu'?ah/gi, 'سورۃ الجمعہ'],
  [/Surah\s+Al-Ma'?idah/gi, 'سورۃ المائدہ'],
  [/Surah\s+Al-Mu'?minun/gi, 'سورۃ المؤمنون'],
  [/Surah\s+Al-Mutaffifin/gi, 'سورۃ المطففین'],
  [/Surah\s+An-Nahl/gi, 'سورۃ النحل'],
  [/Surah\s+An-Nisa/gi, 'سورۃ النساء'],
  [/Surah\s+An-Nur/gi, 'سورۃ النور'],
  [/Surah\s+Ar-Ra'?d/gi, 'سورۃ الرعد'],
  [/Surah\s+Ar-Rahman/gi, 'سورۃ الرحمن'],
  [/Surah\s+Ash-Shams/gi, 'سورۃ الشمس'],
  [/Surah\s+Ash-Sharh/gi, 'سورۃ الم نشرح'],
  [/Surah\s+Ash-Shu'?ara/gi, 'سورۃ الشعراء'],
  [/Surah\s+Ash-Shura/gi, 'سورۃ الشوریٰ'],
  [/Surah\s+At-Talaq/gi, 'سورۃ الطلاق'],
  [/Surah\s+At-Tawbah/gi, 'سورۃ التوبہ'],
  [/Surah\s+Az-Zalzalah/gi, 'سورۃ الزلزال'],
  [/Surah\s+Az-Zumar/gi, 'سورۃ الزمر'],
  [/Surah\s+Fussilat/gi, 'سورۃ حٰم السجدہ'],
  [/Surah\s+Hud/gi, 'سورۃ ہود'],
  [/Surah\s+Ibrahim/gi, 'سورۃ ابراہیم'],
  [/Surah\s+Luqman/gi, 'سورۃ لقمان'],
  [/Surah\s+Maryam/gi, 'سورۃ مریم'],
  [/Surah\s+Taha/gi, 'سورۃ طٰہٰ'],
];

function localizeBookRefToUrdu(text: string): string {
  let localized = text;
  for (const [pattern, urduName] of URDU_BOOK_NAME_MAP) {
    localized = localized.replace(pattern, urduName);
  }
  localized = localized
    .replace(/^Surah\s+/i, 'سورۃ ')
    .replace(/\s+&\s+/g, ' اور ');
  return localized;
}

export function formatBookRef(
  ref?: string,
  categorySlug?: string,
  lang: Language = 'en'
): string | null {
  if (!ref) return null;
  const trimmed = ref.trim();

  const isPureMakhzan =
    /^(?:Makhzan-e-Akhlaq|مخزنِ?\s*اخلاق)(?:\s*-\s*Page\s*[\d\s,&-]+)?(?:\s*\((?:Hukama|Hikayat|Sahaba|Luqman|Seerah|Hadith|Final Conclusion)?\s*Summary\))?(?:\s*-\s*Moral\s*Summary\s*\([^)]+\))?$/i.test(
      trimmed
    );
  if (isPureMakhzan) {
    return null;
  }

  const parenMatch = trimmed.match(
    /^(?:Makhzan-e-Akhlaq|مخزنِ?\s*اخلاق)[^()]*\((Sahih [^)]+|Sunan [^)]+|Shamail [^)]+|Mustadrak [^)]+|Al-[^)]+|Surah [^)]+)\)$/i
  );
  if (parenMatch) {
    const res = parenMatch[1].trim();
    return lang === 'ur' ? localizeBookRefToUrdu(res) : res;
  }

  const cleaned = trimmed
    .replace(/\s*\|\s*(?:Makhzan-e-Akhlaq|مخزنِ?\s*اخلاق).*$/i, '')
    .replace(/\s*&\s*(?:Makhzan-e-Akhlaq|مخزنِ?\s*اخلاق).*$/i, '')
    .replace(/\s*\/\s*(?:Makhzan-e-Akhlaq|مخزنِ?\s*اخلاق).*$/i, '')
    .replace(/\s*\(Makhzan-e-Akhlaq.*?\)$/i, '')
    .replace(/\s+Summary$/i, '')
    .trim();

  const chahalMatch = trimmed.match(/\((Chahal Hadith\s*#[\d,\s#]+)\)/i);
  if (chahalMatch) {
    const chahal = chahalMatch[1].trim();
    return lang === 'ur' ? localizeBookRefToUrdu(chahal) : chahal;
  }

  if (
    !cleaned ||
    /^(?:Makhzan-e-Akhlaq|مخزنِ?\s*اخلاق)(?:\s*-\s*Page\s*[\d\s,&-]+)?$/i.test(cleaned)
  ) {
    return null;
  }

  let normalized = cleaned;
  if (normalized.toLowerCase() === 'seerah') {
    normalized = 'Seerat-un-Nabi ﷺ';
  } else if (normalized.toLowerCase() === 'shamail') {
    normalized = 'Shamail Tirmidhi';
  }

  return lang === 'ur' ? localizeBookRefToUrdu(normalized) : normalized;
}

export function getQuoteText(quote: Quote, lang: Language): string {
  if (lang === 'ur') return quote.urdu;
  if (lang === 'en') return quote.english;
  return quote.roman;
}

export function getQuoteTitle(quote: Quote, lang: Language): string {
  if (quote.title) {
    if (lang === 'ur') return quote.title.ur;
    if (lang === 'en') return quote.title.en;
    return quote.title.ro;
  }
  return '';
}

export function getQuoteAuthor(quote: Quote, lang: Language): string {
  if (lang === 'ur') return quote.authorUrdu;
  if (lang === 'en') return quote.authorEnglish;
  return quote.author;
}

export function getQuoteTashreeh(quote: Quote, lang: Language): string {
  if (lang === 'ur') return quote.tashreeh;
  if (lang === 'en') return quote.tashreehEnglish;
  return quote.tashreehRoman;
}

export function getQuoteAmliSabaq(quote: Quote, lang: Language): string | undefined {
  if (lang === 'ur') return quote.amliSabaq;
  if (lang === 'en') return quote.amliSabaqEnglish;
  return quote.amliSabaqRoman;
}

export function getQuoteSource(quote: Quote, lang: Language): string {
  if (lang === 'ur') return quote.source;
  if (lang === 'en') return quote.sourceEnglish;
  return quote.sourceRoman;
}

export function getQuoteTags(quote: Quote, lang: Language): string[] {
  if (lang === 'ur' && quote.tagsUrdu) return quote.tagsUrdu;
  if (lang === 'en' && quote.tagsEnglish) return quote.tagsEnglish;
  return quote.tags;
}
