import React from 'react';
import type { Metadata } from 'next';
import { buildStaticPageMetadata } from '@/lib/quoteSeo';
import { seoCollections, getQuotesForCollection } from '@/data/collections';
import { quotes } from '@/data/quotes';
import CollectionsIndexView from '@/components/CollectionsIndexView';

export const dynamic = 'force-static';

export const metadata: Metadata = buildStaticPageMetadata({
  path: '/collections',
  lang: 'en',
  title: 'Curated Islamic Quote & Hadith Collections',
  description:
    'Explore curated Islamic collections on Jumma Mubarak, Sabr & Shukr, Rizq & Barakah, and Honoring Parents in English.',
  keywords: ['Islamic Collections', 'Curated Islamic Quotes', 'Jumma Mubarak', 'Patience and Gratitude'],
});

export default function EnglishCollectionsPage() {
  const collectionCounts: Record<string, number> = {};
  for (const col of seoCollections) {
    collectionCounts[col.slug] = getQuotesForCollection(col, quotes).length;
  }
  return <CollectionsIndexView collectionCounts={collectionCounts} />;
}
