import React from 'react';
import type { Metadata } from 'next';
import { buildStaticPageMetadata } from '@/lib/quoteSeo';
import { quotes } from '@/data/quotes';
import MakhzanBookView from '@/components/MakhzanBookView';

export const dynamic = 'force-static';

export const metadata: Metadata = buildStaticPageMetadata({
  path: '/makhzan-e-akhlaq',
  lang: 'ur',
  title: 'کلاسیکی اسلامی اخلاقیات و منتخب ابواب (Classical Islamic Ethics)',
  description:
    'Explore chapters, Islamic moral teachings, Prophetic wisdom, and classical Urdu ethics with Roman Urdu and English commentary.',
  keywords: [
    'Makhzan-e-Akhlaq',
    'مخزنِ اخلاق',
    'Classical Islamic Ethics Urdu',
    'Islamic ethics book Urdu',
    'AkhlaqiBaatein library',
  ],
});

export default function MakhzanEAkhlaqPage() {
  const curatedQuotes = quotes.filter((q) => {
    const rawRef = `${q.bookRef || ''} ${q.source || ''} ${q.sourceEnglish || ''}`.toLowerCase();
    return q.bookSlug === 'makhzan-e-akhlaq' || rawRef.includes('makhzan') || rawRef.includes('مخزن');
  });

  const displayList = curatedQuotes.length > 0 ? curatedQuotes : quotes.slice(0, 36);

  return (
    <MakhzanBookView
      initialQuotes={displayList.slice(0, 12)}
      totalCount={displayList.length}
    />
  );
}
