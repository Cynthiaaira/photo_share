import { del } from '@vercel/blob';
import { checkPasscode } from '../lib/auth.js';

export async function POST(request) {
  try {
    const { passcode, urls } = await request.json();
    checkPasscode(passcode);
    await del(urls.filter(Boolean));
    return Response.json({ ok: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 400 });
  }
}
