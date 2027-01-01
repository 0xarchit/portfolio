import { NextResponse } from 'next/server';
import { getPosts } from '@/utils/sanity';
import { buildLlmsTxt } from '@/utils/llmsTxt';
import type { AllPortfolioData } from '@/types/api';

export const runtime = 'edge';
export const revalidate = 300;

async function getPortfolioData(): Promise<AllPortfolioData | null> {
  const apiUrl = process.env.DATA_API_URL;
  if (!apiUrl) return null;

  try {
    const response = await fetch(`${apiUrl}/v1/all`, {
      next: { revalidate: 300 },
    });

    if (!response.ok) return null;
    return (await response.json()) as AllPortfolioData;
  } catch {
    return null;
  }
}

export async function GET() {
  const [portfolio, posts] = await Promise.all([
    getPortfolioData(),
    getPosts().catch(() => []),
  ]);

  const body = buildLlmsTxt(portfolio, posts);

  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control':
        'public, max-age=300, s-maxage=300, stale-while-revalidate=600',
    },
  });
}
