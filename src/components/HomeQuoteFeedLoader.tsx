'use client';

import React, { useMemo } from 'react';
import { quotes } from '@/data/quotes';
import SearchAndQuoteFeed from '@/components/SearchAndQuoteFeed';

export default function HomeQuoteFeedLoader() {
  const feedQuotes = useMemo(
    () => quotes.filter((q) => q.category !== 'naat-sharif'),
    []
  );

  return <SearchAndQuoteFeed initialQuotes={feedQuotes} />;
}
