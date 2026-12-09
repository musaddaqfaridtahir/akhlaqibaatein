import React from 'react';
import { articles } from '@/data/articles';
import { toArticleSummary } from '@/lib/dataHelpers';
import ArticlesListView from '@/components/ArticlesListView';

export default function ArticlesPage() {
  const summaries = articles.map(toArticleSummary);
  return <ArticlesListView articles={summaries} />;
}
