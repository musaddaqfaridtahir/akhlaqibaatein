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
  return buildNamazCityMetadata(city, 'ro');
}

export default async function RomanCityNamazTimingsPage({ params }: PageProps) {
  const { city } = await params;
  const cityData = getNamazCityBySlug(city);

  if (!cityData) {
    notFound();
  }

  const pageUrl = `${BASE_URL}/roman/tools/namaz-timings/${cityData.slug}`;
  const faqs = getNamazCityFaqs(cityData, 'ro');

  return (
    <>
      <JsonLd
        type="article"
        article={{
          title: `${cityData.nameRo} Namaz Timings Today — Fajr, Zuhr, Asr, Maghrib, Isha`,
          description: `Aaj ke durust ${cityData.nameRo} (${cityData.countryRo}) namaz ke auqat live next Salah countdown aur Hanafi/Shafi'i option ke sath.`,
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
