import { getVisitorCount, incrementVisitorCount } from '@/lib/server/visitors';

function jsonNoStore(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function GET() {
  try {
    const count = await getVisitorCount();
    return jsonNoStore(200, { count });
  } catch (error) {
    console.error('Failed to read visitor count', error);
    return jsonNoStore(500, { error: 'Unable to fetch visitor count.' });
  }
}

export async function POST() {
  try {
    const count = await incrementVisitorCount();
    return jsonNoStore(200, { count });
  } catch (error) {
    console.error('Failed to increment visitor count', error);
    return jsonNoStore(500, { error: 'Unable to update visitor count.' });
  }
}
