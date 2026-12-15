import React from 'react';
import { quotes } from '@/data/quotes';
import { articles } from '@/data/articles';
import { duroodList } from '@/data/durood';
import { duainList } from '@/data/duain';
import BooksPageClient from '@/components/BooksPageClient';

export default function BooksPage() {
  const chapterCounts = [
    quotes.filter((q) => q.category === 'ahkam-e-khuda').length,
    quotes.filter((q) => q.category === 'irshadat-e-nabawi').length,
    quotes.filter((q) => q.category === 'aqwal-e-sahaba').length,
    quotes.filter((q) => q.category === 'khasail-e-nabawi').length,
    quotes.filter((q) => q.category === 'ambiya-o-hukama').length,
  ];

  const rumiArticleCount = articles.filter((a) => a.category === 'hikayat-e-rumi').length;
  const hadithArticleCount = articles.filter((a) => a.category === 'irshadat-e-nabawi').length;

  return (
    <BooksPageClient
      totalQuotesCount={quotes.filter((q) => q.category !== 'naat-sharif').length}
      chapterCounts={chapterCounts}
      rumiArticleCount={rumiArticleCount}
      hadithArticleCount={hadithArticleCount}
      duroodCount={duroodList.length}
      duainCount={duainList.length}
    />
  );
}
