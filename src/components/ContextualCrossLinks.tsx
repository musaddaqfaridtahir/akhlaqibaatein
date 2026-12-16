'use client';

import React from 'react';
import Link from 'next/link';
import { Calculator, Clock, Sparkles, BookOpen, ArrowLeft, ArrowRight } from 'lucide-react';
import type { Language } from '@/data/types';

interface CrossLinkCard {
  href: string;
  titleUr: string;
  titleRo: string;
  titleEn: string;
  descUr: string;
  descRo: string;
  descEn: string;
  icon: 'clock' | 'calc' | 'sparkles' | 'book';
}

interface ContextualCrossLinksProps {
  contextSlug: string;
  lang: Language;
}

export default function ContextualCrossLinks({ contextSlug, lang }: ContextualCrossLinksProps) {
  const isUrdu = lang === 'ur';
  const isRoman = lang === 'ro';
  const isEnglish = lang === 'en';
  const prefix = isEnglish ? '/en' : isRoman ? '/roman' : '';
  const slug = contextSlug.toLowerCase();

  let links: CrossLinkCard[];

  if (/namaz|jummah|qunoot|salah|witr|jumma/.test(slug)) {
    links = [
      {
        href: `${prefix}/tools/namaz-timings`,
        titleUr: 'آج کے نماز کے اوقات اور کاؤنٹ ڈاؤن',
        titleRo: 'Namaz Timings Today & Live Countdown',
        titleEn: 'Daily Namaz Timings & Next Salah Timer',
        descUr: 'لاہور، کراچی، اسلام آباد، لندن اور دنیا بھر کے درست اوقات',
        descRo: 'Lahore, Karachi, Islamabad, London aur global prayer times',
        descEn: 'Accurate Hanafi & Shafi’i prayer times for your city',
        icon: 'clock',
      },
      {
        href: `${prefix}/tools/qaza-namaz-calculator`,
        titleUr: 'قضاء نماز کیلکولیٹر و ٹریکر',
        titleRo: 'Qaza Namaz Calculator & Tracker',
        titleEn: 'Qaza Namaz Lifetime Calculator',
        descUr: 'چھوٹی ہوئی نمازوں کا آسان حساب اور یومیہ ادائیگی کا پلان',
        descRo: 'Chhooti hui namazon ka hisab aur aasan adaigi plan',
        descEn: 'Calculate missed prayers and track daily catch-up progress',
        icon: 'calc',
      },
      {
        href: `${prefix}/durood/durood-e-jumma-khas`,
        titleUr: 'جمعہ کا ۸۰ مرتبہ درود شریف',
        titleRo: 'Jumma Durood 80 Times (With Tasbeeh)',
        titleEn: 'Jumma 80 Times Durood Sharif',
        descUr: 'عربی متن، ترجمہ، فری PDF اور آن لائن تسبیح کاؤنٹر',
        descRo: 'Arabic text, tarjuma, free PDF aur online tasbeeh',
        descEn: 'Full Arabic text, translation, free PDF & live Tasbeeh',
        icon: 'sparkles',
      },
    ];
  } else if (/ramazan|roza|sadaqah|zakat|rizq|qarz|karobar/.test(slug)) {
    links = [
      {
        href: `${prefix}/tools/zakat-calculator`,
        titleUr: 'زکوٰۃ کیلکولیٹر (سونا، چاندی و نقدی)',
        titleRo: 'Zakat Calculator (Gold, Silver & Cash)',
        titleEn: 'Complete Islamic Zakat Calculator',
        descUr: 'نصاب کے مطابق اپنی سالانہ زکوٰۃ کا درست حساب لگائیں',
        descRo: 'Nisab ke mutabiq apni salana Zakat calculate karein',
        descEn: 'Compute net Zakatable wealth accurately in PKR, USD, GBP',
        icon: 'calc',
      },
      {
        href: `${prefix}/tools/fidya-kaffara-calculator`,
        titleUr: 'فدیہ، کفارہ اور صدقہ فطر کیلکولیٹر',
        titleRo: 'Fidya, Kaffara & Sadqa-e-Fitr Calculator',
        titleEn: 'Fidya, Kaffara & Fitrana Calculator',
        descUr: 'گندم، جو، کھجور اور کشمش کے نرخ کے مطابق فوری حساب',
        descRo: 'Gandum, khajoor aur kishmish rates par fori hisab',
        descEn: 'Instant calculation for Fitrana, missed fast Fidya & Kaffara',
        icon: 'calc',
      },
      {
        href: `${prefix}/tools/hijri-date-converter`,
        titleUr: 'ہجری تاریخ کنورٹر و اسلامی تہوار',
        titleRo: 'Hijri Date Converter & Ramadan Countdown',
        titleEn: 'Hijri Calendar Converter & Events',
        descUr: 'آج کی ہجری تاریخ اور رمضان و عید کا لائیو کاؤنٹ ڈاؤن',
        descRo: 'Aaj ki Hijri tarikh aur Ramazan / Eid countdown',
        descEn: 'Convert Gregorian ↔ Hijri dates with moon sighting toggle',
        icon: 'clock',
      },
    ];
  } else if (/bimari|shifa|nazar|manzil|hifazat|tanjina|taj|neend|sone/.test(slug)) {
    links = [
      {
        href: `${prefix}/duain/manzil-dua`,
        titleUr: 'منزل شریف (حفاظت کی قرآنی آیات)',
        titleRo: 'Manzil Shareef Full Arabic & PDF',
        titleEn: 'Manzil Shareef — Complete Ruqyah Verses',
        descUr: 'نظرِ بد، بیماری اور آفات سے حفاظت کا مستند قرآنی ورد',
        descRo: 'Nazar-e-bad aur aafat se hifazat ki Qurani ayaat',
        descEn: 'Complete protective Quranic verses with live counter',
        icon: 'book',
      },
      {
        href: `${prefix}/durood/durood-e-shifa`,
        titleUr: 'درودِ شفاء مکمل مع اردو ترجمہ و PDF',
        titleRo: 'Durood-e-Shifa Full Text & PDF',
        titleEn: 'Durood-e-Shifa (Salawat of Healing)',
        descUr: 'بیماری اور تکلیف میں شفاء و سکون کے لیے مقبول درودِ پاک',
        descRo: 'Bimari aur takleef mein sukoon o shifa ke liye durood',
        descEn: 'Arabic text, translation, printable PDF & Tasbeeh counter',
        icon: 'sparkles',
      },
      {
        href: `${prefix}/tools/asma-ul-husna`,
        titleUr: '۹۹ اسمائے حسنیٰ (معانی و تسبیح)',
        titleRo: '99 Names of Allah (Asma-ul-Husna)',
        titleEn: '99 Names of Allah Explorer & Counter',
        descUr: 'اللہ کے ۹۹ مبارک نام، اردو ترجمہ، فوائد اور تسبیح کاؤنٹر',
        descRo: 'Allah ke 99 mubarak naam, maani aur tap counter',
        descEn: 'Searchable 99 Names of Allah in Arabic, Urdu & English',
        icon: 'sparkles',
      },
    ];
  } else {
    links = [
      {
        href: `${prefix}/tools/namaz-timings`,
        titleUr: 'آج کے نماز کے اوقات اور کاؤنٹ ڈاؤن',
        titleRo: 'Today’s Namaz Timings & Countdown',
        titleEn: 'Daily Namaz Timings & Next Salah Timer',
        descUr: 'اپنے شہر کے مطابق فجر تا عشاء درست اوقاتِ نماز دیکھیں',
        descRo: 'Apne shehar ke mutabiq Fajr ta Isha durust auqat',
        descEn: 'Accurate daily prayer schedule for Pakistan & global cities',
        icon: 'clock',
      },
      {
        href: `${prefix}/chahal-hadith`,
        titleUr: 'چَہل حدیث (۴۰ مستند احادیث حفظ ٹریکر)',
        titleRo: 'Chahal Hadith (40 Authentic Hadiths)',
        titleEn: '40 Short Authentic Hadiths Tracker',
        descUr: 'صحیح بخاری و مسلم کی ۴۰ مختصر احادیث عربی و ترجمے کے ساتھ',
        descRo: '40 mukhtasar sahih ahadith arabi aur tarjuma ke sath',
        descEn: 'Memorize 40 verified short Prophetic traditions effortlessly',
        icon: 'book',
      },
      {
        href: `${prefix}/tools/asma-ul-husna`,
        titleUr: '۹۹ اسمائے حسنیٰ مع اردو ترجمہ',
        titleRo: '99 Names of Allah (Asma-ul-Husna)',
        titleEn: '99 Names of Allah with Meanings',
        descUr: 'مکمل ۹۹ اسمائے الٰہی، تشریح اور ڈیجیٹل کاؤنٹر کے ساتھ',
        descRo: 'Mukammal 99 Asma-ul-Husna aur digital tasbeeh counter',
        descEn: 'Explore all 99 Names of Allah with meanings & tap counter',
        icon: 'sparkles',
      },
    ];
  }

  const renderIcon = (kind: CrossLinkCard['icon']) => {
    if (kind === 'clock') return <Clock className="w-4 h-4 text-[#d4af37]" />;
    if (kind === 'calc') return <Calculator className="w-4 h-4 text-[#d4af37]" />;
    if (kind === 'book') return <BookOpen className="w-4 h-4 text-[#d4af37]" />;
    return <Sparkles className="w-4 h-4 text-[#d4af37]" />;
  };

  return (
    <section className="no-print rounded-3xl p-5 sm:p-6 bg-gradient-to-br from-emerald-50/70 via-white to-amber-50/40 dark:from-[#0b1f18] dark:via-[#11221c] dark:to-[#07130f] border border-emerald-200/80 dark:border-[#d4af37]/30 shadow-xs space-y-4">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h2
          className={`text-base sm:text-lg font-bold text-emerald-950 dark:text-[#fef3c7] flex items-center gap-2 ${
            isUrdu ? 'font-urdu text-lg sm:text-xl' : ''
          }`}
        >
          <Sparkles className="w-4 h-4 text-[#d4af37] shrink-0" />
          <span>
            {isUrdu
              ? 'متعلقہ اسلامی ٹولز اور مستند وسائل'
              : isRoman
              ? 'Mutaaliqa Islami Tools aur Mustanad Wasail'
              : 'Recommended Islamic Tools & Resources'}
          </span>
        </h2>
        <Link
          href={`${prefix}/tools`}
          className={`text-xs font-bold text-emerald-800 dark:text-[#d4af37] hover:underline ${
            isUrdu ? 'font-urdu text-sm' : ''
          }`}
        >
          {isUrdu ? 'تمام ٹولز دیکھیں' : isRoman ? 'Tamam Tools' : 'All Tools'}
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group p-4 rounded-2xl bg-white dark:bg-[#0a1411] border border-stone-200 dark:border-emerald-800/60 hover:border-emerald-600 dark:hover:border-[#d4af37] transition flex flex-col justify-between gap-2.5"
          >
            <div className="space-y-1.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-900/10 dark:bg-emerald-950 border border-[#d4af37]/30 flex items-center justify-center">
                {renderIcon(item.icon)}
              </div>
              <h3
                className={`text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-[#d4af37] transition ${
                  isUrdu ? 'font-urdu text-base leading-[1.8]' : 'leading-snug'
                }`}
              >
                {isUrdu ? item.titleUr : isRoman ? item.titleRo : item.titleEn}
              </h3>
              <p
                className={`text-xs text-slate-600 dark:text-emerald-100/75 line-clamp-2 ${
                  isUrdu ? 'font-urdu leading-[1.85]' : 'leading-relaxed'
                }`}
              >
                {isUrdu ? item.descUr : isRoman ? item.descRo : item.descEn}
              </p>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-[#d4af37]">
              <span className={isUrdu ? 'font-urdu text-xs' : ''}>
                {isUrdu ? 'کھولیں' : isRoman ? 'Kholein' : 'Open'}
              </span>
              {isUrdu ? (
                <ArrowLeft className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" />
              ) : (
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
