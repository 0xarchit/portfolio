import { NextResponse } from 'next/server';
import { buildArdManifest } from '@/utils/agentDiscovery';

export const runtime = 'edge';
export const revalidate = 300;

export function GET() {
  return NextResponse.json(buildArdManifest(), {
    status: 200,
    headers: {
      'Content-Type': 'application/ai-catalog+json; charset=utf-8',
      'Cache-Control':
        'public, max-age=300, s-maxage=300, stale-while-revalidate=600',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
