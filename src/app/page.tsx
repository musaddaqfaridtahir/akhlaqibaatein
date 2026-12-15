import React from 'react';
import { categories } from '@/data/categories';
import { quotes } from '@/data/quotes';
import { duroodList } from '@/data/durood';
import { duainList } from '@/data/duain';
import { naatsList } from '@/data/naats';
import { articles } from '@/data/articles';
import { toArticleSummary } from '@/lib/dataHelpers';
import HomePageClient from '@/components/HomePageClient';

export default function HomePage() {
  const quoteOfTheDay = quotes.find((q) => q.featured) || quotes[0];
  const feedQuotes = quotes.filter((q) => q.category !== 'naat-sharif');
  const initialFeedQuotes = feedQuotes.slice(0, 15);
  const featuredArticles = [...articles]
    .reverse()
    .slice(0, 3)
    .map(toArticleSummary);

  const categoryQuoteCounts: Record<string, number> = {};
  const categoryArticleCounts: Record<string, number> = {};

  for (const cat of categories) {
    categoryQuoteCounts[cat.slug] = quotes.filter((q) => q.category === cat.slug).length;
    categoryArticleCounts[cat.slug] = articles.filter((art) => art.category === cat.slug).length;
  }

  return (
    <HomePageClient
      quoteOfTheDay={quoteOfTheDay}
      initialFeedQuotes={initialFeedQuotes}
      totalFeedQuotes={feedQuotes.length}
      featuredArticles={featuredArticles}
      duroodCount={duroodList.length}
      duainCount={duainList.length}
      naatCount={naatsList.length}
      categoryQuoteCounts={categoryQuoteCounts}
      categoryArticleCounts={categoryArticleCounts}
    />
  );
}
