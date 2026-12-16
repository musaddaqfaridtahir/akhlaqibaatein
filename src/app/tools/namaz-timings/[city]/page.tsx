import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  NAMAZ_SEO_CITIES,
  getNamazCityBySlug,
  buildNamazCityMetadata,
  getNamazCityFaqs,
} from '@/data/namazCities';
import { BASE_URL } from '@/lib/quoteSeo';
import JsonLd from '@/components/JsonLd';
import AdSlot from '@/components/AdSlot';
import NamazTimingsView from '@/components/NamazTimingsView';

interface PageProps {
  params: Promise<{ city: string }>;
}

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return NAMAZ_SEO_CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city } = await params;
  return buildNamazCityMetadata(city, 'ur');
}

export default async function UrduCityNamazTimingsPage({ params }: PageProps) {
  const { city } = await params;
  const cityData = getNamazCityBySlug(city);

  if (!cityData) {
    notFound();
  }

  const pageUrl = `${BASE_URL}/tools/namaz-timings/${cityData.slug}`;
  const faqs = getNamazCityFaqs(cityData, 'ur');

  return (
    <>
      <JsonLd
        type="article"
        article={{
          title: `${cityData.nameUr} نماز کے اوقات آج (${cityData.nameEn} Prayer Times Today)`,
          description: `${cityData.nameUr} (${cityData.countryUr}) میں آج کے درست نماز کے اوقات: فجر، ظہر، عصر، مغرب اور عشاء مع لائیو کاؤنٹ ڈاؤن۔`,
          url: pageUrl,
          author: 'AkhlaqiBaatein.com Editorial Board',
          publishedAt: '2026-12-16',
        }}
      />
      <JsonLd type="faq" faqs={faqs} />

      <div className="space-y-8">
        <AdSlot position="header" />
        <NamazTimingsView
          initialCityId={cityData.slug}
          defaultMethod={cityData.defaultMethod}
          defaultAsr={cityData.defaultAsr}
        />
        <AdSlot position="footer" />
      </div>
    </>
  );
}
