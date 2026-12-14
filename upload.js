import { handleUpload } from '@vercel/blob/client';
import { checkPasscode } from '../lib/auth.js';

// Gives the phone a one-off permission to upload straight to Blob storage.
export async function POST(request) {
  try {
    const result = await handleUpload({
      request,
      body: await request.json(),
      onBeforeGenerateToken: async (pathname, passcode) => {
        checkPasscode(passcode);
        if (!/^(photos\/\d+-[a-z0-9]+\/[\w.-]+|previews\/\d+-[a-z0-9]+\.jpg)$/.test(pathname)) {
          throw new Error('Invalid file name');
        }
        return {
          allowedContentTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/heic', 'image/heif'],
          maximumSizeInBytes: 30 * 1024 * 1024,
          addRandomSuffix: false,
        };
      },
    });
    return Response.json(result);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 400 });
  }
}
