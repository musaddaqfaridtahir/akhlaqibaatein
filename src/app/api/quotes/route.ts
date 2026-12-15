import { NextRequest, NextResponse } from 'next/server';
import { quotes } from '@/data/quotes';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const offset = Math.max(0, parseInt(searchParams.get('offset') || '0', 10) || 0);
  const limit = Math.min(60, Math.max(1, parseInt(searchParams.get('limit') || '20', 10) || 20));
  const category = (searchParams.get('category') || 'All').trim();
  const tag = (searchParams.get('tag') || 'All').trim();
  const q = (searchParams.get('q') || '').trim().toLowerCase();
  const excludeNaat = searchParams.get('excludeNaat') !== '0';
  const makhzanOnly = searchParams.get('makhzan') === '1';

  let filtered = quotes;

  if (makhzanOnly) {
    filtered = filtered.filter((item) => {
      const rawRef = `${item.bookRef || ''} ${item.source || ''} ${item.sourceEnglish || ''}`.toLowerCase();
      return item.bookSlug === 'makhzan-e-akhlaq' || rawRef.includes('makhzan') || rawRef.includes('مخزن');
    });
  } else if (excludeNaat) {
    filtered = filtered.filter((item) => item.category !== 'naat-sharif');
  }

  if (category && category !== 'All') {
    filtered = filtered.filter((item) => item.category === category);
  }

  if (tag && tag !== 'All') {
    const tagLower = tag.toLowerCase();
    filtered = filtered.filter((item) =>
      item.tags.some((t) => t.toLowerCase() === tagLower)
    );
  }

  if (q) {
    filtered = filtered.filter((item) => {
      const haystack = [
        item.urdu,
        item.roman,
        item.english,
        item.author,
        item.authorUrdu,
        item.authorEnglish,
        item.tashreeh,
        item.tashreehRoman,
        item.tashreehEnglish,
        item.title?.ur,
        item.title?.ro,
        item.title?.en,
        ...(item.tags || []),
        ...(item.tagsUrdu || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  const total = filtered.length;
  const items = filtered.slice(offset, offset + limit);

  return NextResponse.json(
    {
      items,
      total,
      offset,
      hasMore: offset + items.length < total,
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
      },
    }
  );
}
