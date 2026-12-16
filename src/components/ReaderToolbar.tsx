'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bookmark, BookmarkCheck, Minus, Plus, RotateCcw, X } from 'lucide-react';
import type { Language } from '@/data/types';

export type ReaderFontScale = 'normal' | 'large' | 'xlarge';

export interface SavedBookmarkItem {
  id: string;
  title: string;
  href: string;
  type: 'durood' | 'duain' | 'article';
}

const FONT_STORAGE_KEY = 'ab_reader_font_scale';
const BOOKMARK_STORAGE_KEY = 'ab_saved_bookmarks_v1';

interface ReaderToolbarProps {
  itemId: string;
  itemTitle: string;
  itemHref: string;
  itemType: 'durood' | 'duain' | 'article';
  lang: Language;
  fontScale: ReaderFontScale;
  onFontScaleChange: (scale: ReaderFontScale) => void;
}

export function useReaderFontScale(): [ReaderFontScale, (s: ReaderFontScale) => void] {
  const [scale, setScaleState] = useState<ReaderFontScale>('normal');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(FONT_STORAGE_KEY) as ReaderFontScale | null;
      if (saved === 'normal' || saved === 'large' || saved === 'xlarge') {
        setScaleState(saved);
      }
    } catch {
      // Ignore storage failures
    }
  }, []);

  const setScale = (next: ReaderFontScale) => {
    setScaleState(next);
    try {
      window.localStorage.setItem(FONT_STORAGE_KEY, next);
    } catch {
      // Ignore storage failures
    }
  };

  return [scale, setScale];
}

export default function ReaderToolbar({
  itemId,
  itemTitle,
  itemHref,
  itemType,
  lang,
  fontScale,
  onFontScaleChange,
}: ReaderToolbarProps) {
  const [bookmarks, setBookmarks] = useState<SavedBookmarkItem[]>([]);
  const [showSavedDrawer, setShowSavedDrawer] = useState(false);

  const isUrdu = lang === 'ur';
  const isRoman = lang === 'ro';

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(BOOKMARK_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setBookmarks(parsed);
      }
    } catch {
      // Ignore malformed storage
    }
  }, []);

  const isSaved = bookmarks.some((b) => b.id === itemId);

  const toggleSave = () => {
    const next = isSaved
      ? bookmarks.filter((b) => b.id !== itemId)
      : [{ id: itemId, title: itemTitle, href: itemHref, type: itemType }, ...bookmarks].slice(0, 30);
    setBookmarks(next);
    try {
      window.localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage failures
    }
  };

  const removeSaved = (id: string) => {
    const next = bookmarks.filter((b) => b.id !== id);
    setBookmarks(next);
    try {
      window.localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage failures
    }
  };

  const decreaseFont = () => {
    if (fontScale === 'xlarge') onFontScaleChange('large');
    else onFontScaleChange('normal');
  };

  const increaseFont = () => {
    if (fontScale === 'normal') onFontScaleChange('large');
    else onFontScaleChange('xlarge');
  };

  return (
    <div className="no-print relative flex items-center justify-between gap-2.5 flex-wrap px-3.5 py-2.5 rounded-2xl bg-stone-50/90 dark:bg-[#0a1411] border border-stone-200 dark:border-emerald-800/50">
      {/* Font Size Controls */}
      <div className="flex items-center gap-1.5">
        <span
          className={`text-[11px] sm:text-xs font-semibold text-slate-600 dark:text-emerald-200/80 me-1 ${
            isUrdu ? 'font-urdu' : ''
          }`}
        >
          {isUrdu ? 'فونٹ سائز:' : isRoman ? 'Text Size:' : 'Text Size:'}
        </span>
        <button
          type="button"
          onClick={decreaseFont}
          disabled={fontScale === 'normal'}
          aria-label="Decrease text size"
          className="px-2.5 py-1 rounded-xl text-xs font-bold bg-white dark:bg-[#11221c] border border-stone-300 dark:border-emerald-700/60 text-slate-800 dark:text-emerald-100 hover:border-emerald-600 disabled:opacity-40 transition cursor-pointer inline-flex items-center gap-0.5"
        >
          <span>A</span>
          <Minus className="w-3 h-3" />
        </button>
        <button
          type="button"
          onClick={increaseFont}
          disabled={fontScale === 'xlarge'}
          aria-label="Increase text size"
          className="px-2.5 py-1 rounded-xl text-xs font-bold bg-white dark:bg-[#11221c] border border-stone-300 dark:border-emerald-700/60 text-slate-800 dark:text-emerald-100 hover:border-emerald-600 disabled:opacity-40 transition cursor-pointer inline-flex items-center gap-0.5"
        >
          <span>A</span>
          <Plus className="w-3 h-3" />
        </button>
        {fontScale !== 'normal' && (
          <button
            type="button"
            onClick={() => onFontScaleChange('normal')}
            aria-label="Reset text size"
            className="p-1.5 rounded-xl text-slate-500 hover:text-emerald-700 dark:hover:text-amber-300 transition cursor-pointer"
            title={isUrdu ? 'اصل سائز' : 'Reset size'}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Save / Bookmark Controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggleSave}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer inline-flex items-center gap-1.5 ${
            isSaved
              ? 'bg-amber-500/20 border-amber-500/60 text-amber-900 dark:text-[#d4af37]'
              : 'bg-white dark:bg-[#11221c] border-stone-300 dark:border-emerald-700/60 text-slate-800 dark:text-emerald-100 hover:border-emerald-600'
          } ${isUrdu ? 'font-urdu leading-normal' : ''}`}
        >
          {isSaved ? <BookmarkCheck className="w-3.5 h-3.5 shrink-0" /> : <Bookmark className="w-3.5 h-3.5 shrink-0" />}
          <span>
            {isSaved
              ? isUrdu
                ? 'محفوظ ہو گیا'
                : isRoman
                ? 'Saved'
                : 'Saved'
              : isUrdu
              ? 'محفوظ کریں'
              : isRoman
              ? 'Save Karein'
              : 'Save'}
          </span>
        </button>

        {bookmarks.length > 0 && (
          <button
            type="button"
            onClick={() => setShowSavedDrawer((v) => !v)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800 hover:border-emerald-500 transition cursor-pointer ${
              isUrdu ? 'font-urdu leading-normal' : ''
            }`}
          >
            {isUrdu
              ? `محفوظ (${bookmarks.length})`
              : isRoman
              ? `Saved (${bookmarks.length})`
              : `Saved (${bookmarks.length})`}
          </button>
        )}
      </div>

      {/* Saved Bookmarks Popover List */}
      {showSavedDrawer && bookmarks.length > 0 && (
        <div className="w-full mt-2 pt-3 border-t border-stone-200 dark:border-emerald-800/50 space-y-2">
          <div className="flex items-center justify-between">
            <span className={`text-xs font-bold text-emerald-900 dark:text-[#d4af37] ${isUrdu ? 'font-urdu text-sm' : ''}`}>
              {isUrdu ? 'آپ کی محفوظ کردہ فہرست' : isRoman ? 'Aap ki Mahfooz Fehrist' : 'Your Saved Reading List'}
            </span>
            <button
              type="button"
              onClick={() => setShowSavedDrawer(false)}
              className="p-1 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
              aria-label="Close saved list"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto">
            {bookmarks.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white dark:bg-[#11221c] border border-stone-200 dark:border-emerald-800/60 text-xs"
              >
                <Link
                  href={item.href}
                  onClick={() => setShowSavedDrawer(false)}
                  className={`truncate font-semibold text-slate-800 dark:text-emerald-100 hover:text-emerald-700 dark:hover:text-[#d4af37] ${
                    isUrdu ? 'font-urdu text-sm leading-normal' : ''
                  }`}
                >
                  {item.title}
                </Link>
                <button
                  type="button"
                  onClick={() => removeSaved(item.id)}
                  className="text-slate-400 hover:text-red-500 shrink-0 cursor-pointer"
                  aria-label="Remove bookmark"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
