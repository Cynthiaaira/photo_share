import { list } from '@vercel/blob';

export async function GET() {
  try {
    const blobs = [];
    let cursor;
    do {
      const page = await list({ cursor, limit: 1000 });
      blobs.push(...page.blobs);
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);

    const previews = new Map();
    for (const b of blobs) {
      const m = b.pathname.match(/^previews\/(.+)\.jpg$/);
      if (m) previews.set(m[1], b.url);
    }

    const photos = [];
    for (const b of blobs) {
      const m = b.pathname.match(/^photos\/([^/]+)\/(.+)$/);
      if (!m) continue;
      photos.push({
        name: m[2],
        url: b.url,
        downloadUrl: b.downloadUrl,
        previewUrl: previews.get(m[1]) || null,
        uploadedAt: b.uploadedAt,
      });
    }
    photos.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));

    return Response.json({ photos }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'Could not load photos. Check that the Blob store is connected.' }, { status: 500 });
  }
}
