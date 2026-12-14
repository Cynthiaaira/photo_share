import { createHash, timingSafeEqual } from 'node:crypto';

const hash = (s) => createHash('sha256').update(String(s)).digest();

export function checkPasscode(given) {
  const expected = process.env.UPLOAD_PASSCODE;
  if (!expected) throw new Error('UPLOAD_PASSCODE is not set in Vercel');
  if (!timingSafeEqual(hash(given), hash(expected))) throw new Error('Wrong passcode');
}
