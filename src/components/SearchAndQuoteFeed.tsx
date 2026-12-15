'use client';

import Link from 'next/link';
import { seoCollections, getCollectionTitle } from '@/data/collections';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X, BookOpen, ChevronDown, Loader2 } from 'lucide-react';
import { Quote } from '@/data/types';
import QuoteCard from './QuoteCard';
import { useLanguage } from '@/context/LanguageContext';
import {
  getQuoteText,
  getQuoteTitle,
  getQuoteAuthor,
  getQuoteTashreeh,
  getQuoteTags,
} from '@/lib/dataHelpers';

interface SearchAndQuoteFeedProps {
  initialQuotes: Quote[];
  initialTotalCount?: number;
  remoteMode?: boolean;
  excludeId?: string;
}

const INITIAL_VISIBLE_COUNT = 15;
const LOAD_MORE_STEP = 20;

export default function SearchAndQuoteFeed({
  initialQuotes,
  initialTotalCount,
  remoteMode = false,
}: SearchAndQuoteFeedProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);
  const [remoteItems, setRemoteItems] = useState<Quote[]>(initialQuotes);
  const [remoteTotal, setRemoteTotal] = useState<number>(initialTotalCount ?? initialQuotes.length);
  const [isLoadingRemote, setIsLoadingRemote] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const isFirstFilterRender = useRef(true);
  const { language, t } = useLanguage();

  const isUrdu = language === 'ur';
  const isRoman = language === 'ro';

  // 5 Essential Category Filter Pills requested by user
  const categoryPillsByLang = {
    ur: [
      { key: 'All', label: 'تمام' },
      { key: 'ahkam-e-khuda', label: 'قرآنی احکام' },
      { key: 'irshadat-e-nabawi', label: 'احادیثِ نبوی ﷺ' },
      { key: 'aqwal-e-sahaba', label: 'اقوالِ صحابہؓ' },
      { key: 'ambiya-o-hukama', label: 'اقوالِ حکماء' },
    ],
    ro: [
      { key: 'All', label: 'Tamam' },
      { key: 'ahkam-e-khuda', label: 'Qurani Ahkam' },
      { key: 'irshadat-e-nabawi', label: 'Ahadith-e-Nabwi ﷺ' },
      { key: 'aqwal-e-sahaba', label: 'Aqwal-e-Sahaba (RA)' },
      { key: 'ambiya-o-hukama', label: 'Aqwal-e-Hukama' },
    ],
    en: [
      { key: 'All', label: 'All' },
      { key: 'ahkam-e-khuda', label: 'Quranic Guidance' },
      { key: 'irshadat-e-nabawi', label: 'Prophetic Hadith ﷺ' },
      { key: 'aqwal-e-sahaba', label: 'Sayings of Sahaba (RA)' },
      { key: 'ambiya-o-hukama', label: 'Sayings of Sages' },
    ],
  }[language];

  const quickPillsByLang = {
    ur: [
      { key: 'All', label: 'تمام اقوال' },
      { key: 'Islah', label: 'اصلاح' },
      { key: 'Sabr', label: 'صبر' },
      { key: 'Shukr', label: 'شکر' },
      { key: 'Hamsaya', label: 'ہمسایہ' },
      { key: 'Ilm', label: 'علم' },
      { key: 'Akhlaq', label: 'اخلاق' },
      { key: 'Tawazoh', label: 'تواضع' },
    ],
    ro: [
      { key: 'All', label: 'Tamam Aqwal' },
      { key: 'Islah', label: 'Islah' },
      { key: 'Sabr', label: 'Sabr' },
      { key: 'Shukr', label: 'Shukr' },
      { key: 'Hamsaya', label: 'Hamsaya' },
      { key: 'Ilm', label: 'Ilm' },
      { key: 'Akhlaq', label: 'Akhlaq' },
      { key: 'Tawazoh', label: 'Tawazoh' },
    ],
    en: [
      { key: 'All', label: 'All Sayings' },
      { key: 'Islah', label: 'Self-Reform' },
      { key: 'Sabr', label: 'Patience' },
      { key: 'Shukr', label: 'Gratitude' },
      { key: 'Hamsaya', label: 'Neighbors' },
      { key: 'Ilm', label: 'Knowledge' },
      { key: 'Akhlaq', label: 'Character' },
      { key: 'Tawazoh', label: 'Humility' },
    ],
  }[language];

  useEffect(() => {
    if (!remoteMode) return;
    if (isFirstFilterRender.current) {
      isFirstFilterRender.current = false;
      return;
    }

    // Restore instant SSR initial list when all filters are cleared
    if (!searchQuery.trim() && selectedCategory === 'All' && selectedTag === 'All') {
      setRemoteItems(initialQuotes);
      setRemoteTotal(initialTotalCount ?? initialQuotes.length);
      setIsLoadingRemote(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsLoadingRemote(true);
      try {
        const params = new URLSearchParams({
          offset: '0',
          limit: String(INITIAL_VISIBLE_COUNT),
          category: selectedCategory,
          tag: selectedTag,
          q: searchQuery.trim(),
          excludeNaat: '1',
        });
        const res = await fetch(`/api/quotes?${params.toString()}`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = await res.json();
        setRemoteItems(data.items || []);
        setRemoteTotal(typeof data.total === 'number' ? data.total : 0);
      } catch {
        // Ignore aborted requests
      } finally {
        setIsLoadingRemote(false);
      }
    }, searchQuery.trim() ? 220 : 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [remoteMode, searchQuery, selectedCategory, selectedTag, initialQuotes, initialTotalCount]);

  const handleLoadMoreRemote = async () => {
    if (isLoadingMore) return;
    setIsLoadingMore(true);
    try {
      const params = new URLSearchParams({
        offset: String(remoteItems.length),
        limit: String(LOAD_MORE_STEP),
        category: selectedCategory,
        tag: selectedTag,
        q: searchQuery.trim(),
        excludeNaat: '1',
      });
      const res = await fetch(`/api/quotes?${params.toString()}`);
      if (!res.ok) return;
      const data = await res.json();
      const newItems: Quote[] = data.items || [];
      setRemoteItems((prev) => {
        const existingIds = new Set(prev.map((p) => p.id));
        return [...prev, ...newItems.filter((item) => !existingIds.has(item.id))];
      });
      if (typeof data.total === 'number') {
        setRemoteTotal(data.total);
      }
    } catch {
      // Ignore network errors silently
    } finally {
      setIsLoadingMore(false);
    }
  };

  const filteredQuotes = useMemo(() => {
    if (remoteMode) return remoteItems;
    return initialQuotes.filter((q) => {
      // Filter by tag
      if (selectedTag !== 'All') {
        const hasTag = q.tags.some(
          (item) => item.toLowerCase() === selectedTag.toLowerCase()
        );
        if (!hasTag) return false;
      }

      // Filter by category
      if (selectedCategory !== 'All' && q.category !== selectedCategory) {
        return false;
      }

      // Filter by search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const text = getQuoteText(q, language).toLowerCase();
        const title = getQuoteTitle(q, language).toLowerCase();
        const author = getQuoteAuthor(q, language).toLowerCase();
        const tashreeh = getQuoteTashreeh(q, language).toLowerCase();
        const tags = getQuoteTags(q, language).join(' ').toLowerCase();

        // Also search across alternative languages for user convenience
        const anyText = `${q.urdu} ${q.roman} ${q.english} ${q.author} ${q.authorUrdu} ${q.authorEnglish} ${q.title ? `${q.title.ur} ${q.title.ro} ${q.title.en}` : ''}`.toLowerCase();

        if (
          !text.includes(query) &&
          !title.includes(query) &&
          !author.includes(query) &&
          !tashreeh.includes(query) &&
          !tags.includes(query) &&
          !anyText.includes(query)
        ) {
          return false;
        }
      }

      return true;
    });
  }, [remoteMode, remoteItems, initialQuotes, searchQuery, selectedTag, selectedCategory, language]);

  const visibleQuotes = useMemo(() => {
    if (remoteMode) return remoteItems;
    return filteredQuotes.slice(0, visibleCount);
  }, [remoteMode, remoteItems, filteredQuotes, visibleCount]);

  const totalMatchingCount = remoteMode ? remoteTotal : filteredQuotes.length;
  const remainingCount = Math.max(0, totalMatchingCount - visibleQuotes.length);
  const nextBatchCount = Math.min(LOAD_MORE_STEP, remainingCount);

  return (
    <section className="w-full space-y-4 sm:space-y-6">
      {/* Search Input Bar with Strict Isolation */}
      <div className="relative max-w-3xl mx-auto">
        <div className="relative flex items-center h-12 shadow-sm rounded-2xl overflow-hidden border border-stone-300 dark:border-emerald-800/60 bg-white dark:bg-[#11221c] focus-within:ring-2 focus-within:ring-emerald-800/60 transition">
          <div className="px-3.5 text-emerald-800 dark:text-emerald-400 shrink-0">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleCount(INITIAL_VISIBLE_COUNT);
            }}
            placeholder={t.searchPlaceholder}
            className={`w-full h-full py-0 px-2 text-sm sm:text-base bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none ${
              isUrdu ? 'font-urdu leading-normal' : ''
            }`}
            aria-label="Search"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setVisibleCount(INITIAL_VISIBLE_COUNT);
              }}
              className="px-3.5 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 shrink-0"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 5 Primary Category Filter Pills Bar */}
      <div className="w-full max-w-full overflow-hidden pt-1 space-y-2.5">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-3.5 px-3.5 sm:mx-0 sm:px-0 sm:flex-wrap no-scrollbar">
          <span
            className={`text-xs font-bold text-[#d4af37] uppercase tracking-wider px-1 hidden sm:inline shrink-0 ${
              isUrdu ? 'font-urdu text-xs' : ''
            }`}
          >
            {isUrdu ? 'بنیادی اقسام:' : isRoman ? 'Aqsam:' : 'Categories:'}
          </span>
          {categoryPillsByLang.map((pill) => {
            const isActive = selectedCategory === pill.key;
            return (
              <button
                key={pill.key}
                onClick={() => {
                  setSelectedCategory(pill.key);
                  setVisibleCount(INITIAL_VISIBLE_COUNT);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                  isUrdu ? 'font-urdu text-sm leading-normal' : ''
                } ${
                  isActive
                    ? 'bg-[#d4af37] text-[#0a1411] shadow-sm font-black'
                    : 'bg-white dark:bg-[#11221c] text-slate-800 dark:text-emerald-100 border border-stone-300 dark:border-emerald-800/60 hover:border-[#d4af37]'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {/* Quick Topic Pills Bar (Swipeable on Mobile) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-3.5 px-3.5 sm:mx-0 sm:px-0 sm:flex-wrap no-scrollbar">
          <span
            className={`text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider px-1 hidden sm:inline shrink-0 ${
              isUrdu ? 'font-urdu text-xs' : ''
            }`}
          >
            {t.topicsHeading}
          </span>
          {quickPillsByLang.map((pill) => {
            const isActive = selectedTag === pill.key;
            return (
              <button
                key={pill.key}
                onClick={() => {
                  setSelectedTag(pill.key);
                  setVisibleCount(INITIAL_VISIBLE_COUNT);
                }}
                className={`px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                  isUrdu ? 'font-urdu text-xs leading-normal' : ''
                } ${
                  isActive
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-stone-300 dark:border-slate-700 hover:border-emerald-700 hover:text-emerald-800'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {/* Crawlable SEO Collection Hubs Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-3.5 px-3.5 sm:mx-0 sm:px-0 sm:flex-wrap no-scrollbar">
          <Link
            href="/collections"
            className={`text-xs font-bold text-amber-800 dark:text-amber-400 hover:underline px-1 shrink-0 ${
              isUrdu ? 'font-urdu text-xs' : 'uppercase tracking-wider'
            }`}
          >
            {isUrdu
              ? 'مقبول موضوعاتی مجموعے:'
              : language === 'ro'
              ? 'Popular Collections:'
              : 'Popular Collections:'}
          </Link>
          {seoCollections.map((col) => (
            <Link
              key={col.slug}
              href={`/collections/${col.slug}`}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition shrink-0 bg-amber-50/90 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-900/60 text-amber-950 dark:text-amber-300 border border-amber-300/80 dark:border-amber-700/50 ${
                isUrdu ? 'font-urdu text-xs leading-normal' : ''
              }`}
            >
              {getCollectionTitle(col, language)}
            </Link>
          ))}
        </div>
      </div>

      {/* Results Count & Reset Filter */}
      <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 px-1">
        <span className={isUrdu ? 'font-urdu text-xs sm:text-sm' : ''}>
          {t.availableQuotes} <strong>{totalMatchingCount}</strong> {t.itemsFound}
        </span>
        {(searchQuery || selectedTag !== 'All' || selectedCategory !== 'All') && (
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedTag('All');
              setSelectedCategory('All');
              setVisibleCount(INITIAL_VISIBLE_COUNT);
            }}
            className={`text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 ${
              isUrdu ? 'font-urdu text-xs sm:text-sm' : ''
            }`}
          >
            <span>{t.resetFilters}</span>
          </button>
        )}
      </div>

      {/* Sleek Line-by-Line List of Quotes */}
      {isLoadingRemote ? (
        <div className="flex items-center justify-center py-12 bg-white dark:bg-[#11221c] rounded-3xl border border-stone-200 dark:border-emerald-800/60">
          <Loader2 className="w-6 h-6 animate-spin text-emerald-700 dark:text-amber-400" />
        </div>
      ) : totalMatchingCount > 0 ? (
        <div className="space-y-4 sm:space-y-5">
          <div className="flex flex-col gap-3">
            {visibleQuotes.map((quote, idx) => (
              <QuoteCard key={quote.id} quote={quote} index={idx} />
            ))}
          </div>

          {remainingCount > 0 && (
            <div className="pt-2 pb-2 flex flex-col items-center justify-center gap-3">
              <p
                className={`text-xs sm:text-sm text-slate-500 dark:text-slate-400 ${
                  isUrdu ? 'font-urdu leading-normal' : ''
                }`}
              >
                {isUrdu
                  ? `اس وقت ${visibleQuotes.length} از ${totalMatchingCount} اقوال دکھائے جا رہے ہیں`
                  : language === 'ro'
                  ? `Abhi ${visibleQuotes.length} / ${totalMatchingCount} aqwal dikhaye ja rahe hain`
                  : `Showing ${visibleQuotes.length} of ${totalMatchingCount} sayings`}
              </p>

              <div className="w-52 h-1.5 rounded-full bg-stone-200 dark:bg-emerald-950 overflow-hidden">
                <div
                  className="h-full bg-emerald-700 dark:bg-amber-400 transition-all duration-300 rounded-full"
                  style={{
                    width: `${Math.min(100, (visibleQuotes.length / totalMatchingCount) * 100)}%`,
                  }}
                />
              </div>

              <button
                type="button"
                disabled={isLoadingMore}
                onClick={() =>
                  remoteMode
                    ? handleLoadMoreRemote()
                    : setVisibleCount((prev) => prev + LOAD_MORE_STEP)
                }
                className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer disabled:opacity-60 ${
                  isUrdu ? 'font-urdu leading-normal' : ''
                }`}
              >
                {isLoadingMore ? (
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                ) : isUrdu ? (
                  <span>مزید اقوال دیکھیں ({nextBatchCount} مزید)</span>
                ) : language === 'ro' ? (
                  <span>Mazeed Aqwal Dekhein ({nextBatchCount} aur)</span>
                ) : (
                  <span>Load More Sayings ({nextBatchCount} More)</span>
                )}
                {!isLoadingMore && <ChevronDown className="w-4 h-4 shrink-0" />}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-16 px-4 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800">
          <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-3" />
          <h3
            className={`text-base font-semibold text-slate-800 dark:text-slate-200 ${
              isUrdu ? 'font-urdu text-xl' : ''
            }`}
          >
            {t.noResultsTitle}
          </h3>
          <p
            className={`text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto ${
              isUrdu ? 'font-urdu text-sm' : ''
            }`}
          >
            {t.noResultsDesc}
          </p>
        </div>
      )}
    </section>
  );
}
