'use client';

import React from 'react';
import Link from 'next/link';
import {
  Library,
  BookOpen,
  Layers,
  BookmarkCheck,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import {
  books,
  getBookTitle,
  getBookDesc,
  getBookAuthor,
  getChapterTitle,
  getChapterDesc,
} from '@/data/books';
import AdSlot from '@/components/AdSlot';
import { useLanguage } from '@/context/LanguageContext';

export interface BooksPageClientProps {
  totalQuotesCount: number;
  chapterCounts: number[];
  rumiArticleCount: number;
  hadithArticleCount: number;
  duroodCount: number;
  duainCount: number;
}

export default function BooksPageClient({
  totalQuotesCount,
  chapterCounts,
  rumiArticleCount,
  hadithArticleCount,
  duroodCount,
  duainCount,
}: BooksPageClientProps) {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const isRoman = language === 'ro';
  const isEnglish = language === 'en';
  const prefix = isEnglish ? '/en' : isRoman ? '/roman' : '';

  const availableBooks = books.filter((b) => b.status === 'available');

  const liveCollections = [
    {
      slug: 'masnavi-rumi',
      href: `${prefix}/articles`,
      badgeUr: `${rumiArticleCount} حکایاتِ رومیؒ`,
      badgeRo: `${rumiArticleCount} Hikayat-e-Rumi`,
      badgeEn: `${rumiArticleCount} Masnavi Stories`,
      titleUr: 'حکایاتِ مثنوی مولانا رومیؒ (دفتر اول تا ششم)',
      titleRo: 'Hikayat-e-Masnavi Maulana Rumi (Daftar 1–6)',
      titleEn: 'Parables of Rumi’s Masnavi (Books 1–6)',
      authorUr: 'مولانا جلال الدین رومیؒ (تازہ عصری اردو تعبیر)',
      authorRo: 'Maulana Jalaluddin Rumi (Fresh Modern Rewrite)',
      authorEn: 'Maulana Jalaluddin Rumi (Original Modern Retelling)',
      descUr: 'مثنوی شریف کی معروف روحانی و اخلاقی حکایات، آسان اردو، رومن اردو اور انگلش میں عملی اسباق کے ساتھ۔',
      descRo: 'Masnavi Shareef ki mashhoor akhlaqi hikayaat aasan Urdu, Roman aur English mein amli asbaaq ke sath.',
      descEn: 'Timeless spiritual parables from Rumi’s Masnavi rewritten in clear Urdu, Roman Urdu, and English with daily lessons.',
    },
    {
      slug: 'muntakhib-ahadith',
      href: `${prefix}/articles`,
      badgeUr: `${hadithArticleCount} موضوعاتی کتب و گائیڈز`,
      badgeRo: `${hadithArticleCount} Hadith Guides`,
      badgeEn: `${hadithArticleCount} Topic Guides`,
      titleUr: 'موضوعاتی مجموعہ احادیثِ نبوی ﷺ (صحاحِ ستہ)',
      titleRo: 'Muntakhib Ahadith-e-Mubarakah (Topic-Wise)',
      titleEn: 'Topic-Wise Authentic Hadith Compilations',
      authorUr: 'صحیح بخاری، صحیح مسلم و سننِ اربعہ',
      authorRo: 'Sahih Bukhari, Sahih Muslim & Sunan-e-Arbaa',
      authorEn: 'Sahih Bukhari, Sahih Muslim & Sunan Collections',
      descUr: 'نماز، والدین کے حقوق، رزقِ حلال، صبر، توبہ، صدقہ، رمضان اور ازدواجی حقوق پر مستند احادیث بمع عربی متن و تشریح۔',
      descRo: 'Namaz, walidain, rizq-e-halal, sabr, tauba, sadaqah aur Ramazan par mustanad ahadith arabi matn o tashreeh ke sath.',
      descEn: 'Curated authentic Hadith guides on prayer, parents, halal livelihood, charity, repentance, and family ethics.',
    },
    {
      slug: 'durood-library',
      href: `${prefix}/durood`,
      badgeUr: `${duroodCount} درودِ پاک`,
      badgeRo: `${duroodCount} Durood-e-Pak`,
      badgeEn: `${duroodCount} Salawat`,
      titleUr: 'مجموعہ درود شریف و اورادِ صالحین',
      titleRo: 'Majmooa Durood Shareef o Awrad',
      titleEn: 'Treasury of Prophetic Durood & Salawat',
      authorUr: 'مسنون درود و صلحاء کے معمولات',
      authorRo: 'Masnoon Durood & Classical Litanies',
      authorEn: 'Sunnah Salawat & Classical Awrad',
      descUr: 'درودِ ابراہیمی سمیت مستند درودِ پاک اعراب شدہ عربی متن، ترجمے، پرنٹ ایبل پی ڈی ایف اور آن لائن تسبیح کے ساتھ۔',
      descRo: 'Durood-e-Ibrahimi samait mustanad durood arabi matn, tarjuma, PDF sheet aur online tasbeeh ke sath.',
      descEn: 'Authenticated Prophetic salawat with vowelized Arabic script, translations, printable PDF sheets, and live Tasbeeh.',
    },
    {
      slug: 'masnoon-duain',
      href: `${prefix}/duain`,
      badgeUr: `${duainCount} مسنون دعائیں`,
      badgeRo: `${duainCount} Masnoon Duain`,
      badgeEn: `${duainCount} Daily Duas`,
      titleUr: 'حصنِ مسنون: قرآنی و نبوی دعائیں',
      titleRo: 'Hisn-e-Masnoon: Qurani o Nabawi Duain',
      titleEn: 'Fortress of Masnoon Quranic & Prophetic Duas',
      authorUr: 'قرآنِ کریم و صحاحِ ستہ',
      authorRo: 'Al-Quran & Authentic Sunnah',
      authorEn: 'The Noble Quran & Authentic Sunnah',
      descUr: 'صبح و شام، شفا، قرض سے نجات، حفاظت اور روزمرہ زندگی کی مسنون دعائیں عربی متن، تلفظ اور تشریح کے ساتھ۔',
      descRo: 'Subah sham, shifa, qarz se nijat aur rozmarrah zindagi ki masnoon duain mukammal hawale ke sath.',
      descEn: 'Verified daily supplications for morning, evening, healing, debt relief, and protection with clear references.',
    },
  ];

  const headers = {
    ur: {
      badge: 'اسلامی اخلاقیات و علمی ذخیرہ',
      title: 'کتب خانہ: کلاسیکی اخلاقی و علمی مجموعے',
      desc: 'مستند قرآنی تعلیمات، احادیثِ نبوی ﷺ، اقوالِ صحابہؓ اور کلاسیکی اخلاقی ادب کا سہ لسانی آن لائن ذخیرہ۔',
      editionBadge: 'موضوعاتی اخلاقی انتخاب',
      authorLabel: 'علمی ماخذ:',
      pubLabel: 'ایڈیشن:',
      chaptersHeading: 'اہم موضوعاتی ابواب',
      quotesCountLabel: 'اقوال',
      liveHubsHeading: 'مزید مکمل آن لائن علمی مجموعے',
      liveHubsDesc: 'ہمارے پورٹل پر مکمل طور پر دستیاب تحقیقی، اخلاقی اور روحانی سلسلے مطالعہ فرمائیں',
      exploreBtn: 'مطالعہ کریں',
    },
    ro: {
      badge: 'Islami Akhlaqiat o Ilmi Zakheera',
      title: 'Kutub Khana: Classic Akhlaqi o Ilmi Majmooe',
      desc: 'Mustanad Qurani taleemat, Ahadith-e-Nabawi ﷺ, Aqwal-e-Sahaba (RA) aur classic akhlaqi adab ka trilingual online zakheera.',
      editionBadge: 'Mauzooati Akhlaqi Intekhab',
      authorLabel: 'Ilmi Maakhiz:',
      pubLabel: 'Edition:',
      chaptersHeading: 'Ahem Mauzooati Abwab',
      quotesCountLabel: 'aqwal',
      liveHubsHeading: 'Mazeed Mukammal Online Ilmi Majmooe',
      liveHubsDesc: 'Portal par mukammal tor par dastyab tehqeeqi, akhlaqi aur roohani silsilay parhein',
      exploreBtn: 'Mutala Karein',
    },
    en: {
      badge: 'Classical Islamic Ethics & Knowledge Library',
      title: 'Library: Curated Islamic Ethical Collections',
      desc: 'A structured trilingual digital archive of Quranic ethics, authentic Prophetic traditions, sayings of the Companions, and classical moral literature.',
      editionBadge: 'Thematic Ethics Archive',
      authorLabel: 'Sources:',
      pubLabel: 'Edition:',
      chaptersHeading: 'Primary Thematic Chapters',
      quotesCountLabel: 'Sayings',
      liveHubsHeading: 'Complete Live Reading Collections',
      liveHubsDesc: 'Explore our fully published series of Rumi parables, authentic Hadith guides, Durood, and Masnoon Duas',
      exploreBtn: 'Read Collection',
    },
  }[language];

  return (
    <div className="space-y-12">
      {/* Header Banner */}
      <section className="rounded-2xl sm:rounded-3xl py-6 px-4 sm:py-10 sm:px-12 bg-gradient-to-br from-white via-emerald-50/40 to-amber-50/30 dark:from-emerald-950 dark:via-emerald-900 dark:to-slate-950 text-slate-900 dark:text-white shadow-md dark:shadow-xl border border-stone-200/90 dark:border-amber-500/30">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-amber-500/20 text-emerald-900 dark:text-amber-300 text-xs font-semibold border border-emerald-200 dark:border-amber-500/30">
            <Library className="w-3.5 h-3.5 text-emerald-700 dark:text-amber-400" />
            <span className={isUrdu ? 'font-urdu' : ''}>{headers.badge}</span>
          </div>

          <h1
            className={`text-xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white break-words ${
              isUrdu ? 'font-urdu leading-[1.8]' : 'leading-tight'
            }`}
          >
            {headers.title}
          </h1>

          <p
            className={`text-xs sm:text-base text-slate-700 dark:text-emerald-100/90 break-words ${
              isUrdu ? 'font-urdu leading-[1.85]' : 'leading-relaxed'
            }`}
          >
            {headers.desc}
          </p>

          <div className="pt-2">
            <Link
              href="/makhzan-e-akhlaq"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs sm:text-sm shadow-sm transition ${
                isUrdu ? 'font-urdu leading-normal' : ''
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>
                {isUrdu
                  ? 'مکمل اخلاقی ابواب و اقوال دیکھیں'
                  : isRoman
                  ? 'Mukammal Akhlaqi Abwab Kholein'
                  : 'Explore Thematic Ethics Chapters'}
              </span>
            </Link>
          </div>
        </div>
      </section>

      <AdSlot position="header" />

      {/* Scholarly Foundations Box */}
      <section className="p-4 sm:p-6 rounded-2xl bg-emerald-50/80 dark:bg-[#0d1b16] border border-emerald-200 dark:border-emerald-700/50 space-y-2">
        <div className="flex items-center gap-2 text-emerald-950 dark:text-emerald-300 font-bold text-sm sm:text-base">
          <BookOpen className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
          <span className={isUrdu ? 'font-urdu' : ''}>
            {isUrdu ? 'علمی مآخذ و تحقیقی معیار' : isRoman ? 'Ilmi Maakhiz aur Tehqeeqi Meyar' : 'Scholarly Foundations & Editorial Standards'}
          </span>
        </div>
        <p className={isUrdu ? 'font-urdu text-base sm:text-lg leading-[2.2] text-slate-800 dark:text-emerald-100/90' : 'text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-emerald-100/90'}>
          {isUrdu
            ? 'اس پلیٹ فارم کے تمام اخلاقی مضامین، احادیث اور حکایات کو قرآنِ مجید، صحاحِ ستہ (صحیح بخاری، صحیح مسلم و سننِ اربعہ) اور کلاسیکی اسلامی ادب کی روشنی میں تازہ اور آسان عصری زبان میں مرتب کیا گیا ہے۔'
            : isRoman
            ? 'Is platform ke tamam akhlaqi mazameen, ahadith aur hikayaat ko Quran-e-Majeed, Sihah-e-Sittah (Sahih Bukhari, Sahih Muslim) aur classical Islami adab ki roshni mein taza aur aasan zaban mein murattab kiya gaya hai.'
            : 'All ethical essays, Hadith guides, and classical parables on this portal are freshly composed in clear modern language grounded in the Noble Quran, the Six Canonical Hadith Collections, and classical Islamic ethical literature.'}
        </p>
      </section>

      {/* Primary Available Archive */}
      {availableBooks.map((book) => {
        const bookTitle = getBookTitle(book, language);
        const bookDesc = getBookDesc(book, language);
        const bookAuthor = getBookAuthor(book, language);

        const chapterCategoryLinks = [
          '/category/ahkam-e-khuda',
          '/category/irshadat-e-nabawi',
          '/category/aqwal-e-sahaba',
          '/category/khasail-e-nabawi',
          '/category/ambiya-o-hukama',
        ];

        return (
          <section
            key={book.slug}
            className="rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 bg-white dark:bg-[#11221c] border border-emerald-900/10 dark:border-emerald-800/60 shadow-xl space-y-6 sm:space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-semibold mb-2">
                  <BookmarkCheck className="w-3.5 h-3.5 text-amber-500" />
                  <span>
                    {headers.editionBadge} • {totalQuotesCount} {headers.quotesCountLabel}
                  </span>
                </div>
                <h2
                  className={`text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white ${
                    isUrdu ? 'font-urdu leading-[2.0]' : 'leading-tight'
                  }`}
                >
                  {bookTitle}
                </h2>
              </div>

              <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
                <p>
                  <strong>{headers.authorLabel} </strong> {bookAuthor}
                </p>
                <p>
                  <strong>{headers.pubLabel} </strong> {book.publicationYear}
                </p>
              </div>
            </div>

            <p
              className={`text-base sm:text-lg text-slate-700 dark:text-slate-300 ${
                isUrdu ? 'font-urdu leading-[2.3]' : 'leading-relaxed'
              }`}
            >
              {bookDesc}
            </p>

            {/* Chapters Breakdown */}
            <div className="space-y-4">
              <h3 className={`text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 ${isUrdu ? 'font-urdu text-2xl' : ''}`}>
                <Layers className="w-5 h-5 text-amber-500" />
                <span>{headers.chaptersHeading}</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {book.chapters.map((ch, idx) => {
                  const chTitle = getChapterTitle(ch, language);
                  const chDesc = getChapterDesc(ch, language);
                  const href = chapterCategoryLinks[idx] || '/#categories';
                  const liveCount = chapterCounts[idx] ?? ch.quoteCount;

                  return (
                    <Link
                      key={ch.number}
                      href={href}
                      className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-2 hover:border-emerald-500 transition block"
                    >
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-bold text-amber-600 dark:text-amber-400">
                          #{ch.number}
                        </span>
                        <span>
                          {liveCount} {headers.quotesCountLabel}
                        </span>
                      </div>

                      <h4
                        className={`text-lg font-bold text-slate-900 dark:text-white ${
                          isUrdu ? 'font-urdu leading-[2.0]' : 'leading-snug'
                        }`}
                      >
                        {chTitle}
                      </h4>
                      <p
                        className={`text-xs text-slate-500 dark:text-slate-400 pt-1 ${
                          isUrdu ? 'font-urdu leading-[1.9]' : 'leading-relaxed'
                        }`}
                      >
                        {chDesc}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      <AdSlot position="in-article" />

      {/* Live Curated Collections (Replacing Coming Soon placeholders) */}
      <section className="space-y-6">
        <div>
          <h2 className={`text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white ${isUrdu ? 'font-urdu' : ''}`}>
            {headers.liveHubsHeading}
          </h2>
          <p className={`text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 ${isUrdu ? 'font-urdu leading-relaxed' : ''}`}>
            {headers.liveHubsDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {liveCollections.map((col) => (
            <Link
              key={col.slug}
              href={col.href}
              className="group p-6 rounded-3xl bg-white dark:bg-[#11221c] border border-stone-200 dark:border-emerald-800/60 shadow-sm hover:shadow-lg hover:border-emerald-600 dark:hover:border-[#d4af37] transition flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <span className={`inline-flex px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-amber-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800 ${isUrdu ? 'font-urdu leading-normal' : ''}`}>
                  {isUrdu ? col.badgeUr : isRoman ? col.badgeRo : col.badgeEn}
                </span>

                <h3 className={`text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-[#d4af37] transition ${isUrdu ? 'font-urdu leading-[1.95]' : 'leading-snug'}`}>
                  {isUrdu ? col.titleUr : isRoman ? col.titleRo : col.titleEn}
                </h3>

                <p className={`text-xs text-slate-500 dark:text-emerald-300/80 ${isUrdu ? 'font-urdu' : ''}`}>
                  {headers.authorLabel} {isUrdu ? col.authorUr : isRoman ? col.authorRo : col.authorEn}
                </p>

                <p className={`text-xs sm:text-sm text-slate-600 dark:text-slate-300 pt-1 ${isUrdu ? 'font-urdu leading-[2.0]' : 'leading-relaxed'}`}>
                  {isUrdu ? col.descUr : isRoman ? col.descRo : col.descEn}
                </p>
              </div>

              <div className={`pt-3 border-t border-stone-100 dark:border-emerald-800/40 flex items-center justify-between text-xs font-bold text-emerald-800 dark:text-[#d4af37] ${isUrdu ? 'font-urdu text-sm' : ''}`}>
                <span>{headers.exploreBtn}</span>
                {isUrdu ? (
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                ) : (
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
