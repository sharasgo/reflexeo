import crypto from 'crypto';

export type CaptchaOperator = '+' | '−';

export interface SignedCaptchaPayload {
  a: number;
  b: number;
  operator: CaptchaOperator;
  token: string;
}

interface InternalTokenData {
  answer: number;
  exp: number;
  nonce: string;
}

// Keep signing secret strictly server-side; fall back to an ephemeral in-memory secret when unset.
const fallbackSecret = crypto.randomBytes(32).toString('hex');

function getSigningSecret(): string {
  return process.env.CAPTCHA_SECRET || fallbackSecret;
}

function signData(encoded: string): string {
  return crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');
}

export function createSignedCaptcha(): SignedCaptchaPayload {
  const useAddition = crypto.randomInt(0, 100) >= 35;
  let a: number;
  let b: number;
  let operator: CaptchaOperator;
  let answer: number;

  if (useAddition) {
    a = crypto.randomInt(2, 10); // 2..9
    b = crypto.randomInt(1, 9); // 1..8
    operator = '+';
    answer = a + b;
  } else {
    a = crypto.randomInt(6, 13); // 6..12
    b = crypto.randomInt(1, 6); // 1..5
    operator = '−';
    answer = a - b;
  }

  const data: InternalTokenData = {
    answer,
    exp: Date.now() + 15 * 60 * 1000, // 15 minutes
    nonce: crypto.randomBytes(8).toString('hex'),
  };

  const encoded = Buffer.from(JSON.stringify(data), 'utf8').toString('base64url');
  const sig = signData(encoded);

  return {
    a,
    b,
    operator,
    token: `${encoded}.${sig}`,
  };
}

export function verifySignedCaptcha(token: unknown, userAnswer: unknown): boolean {
  if (typeof token !== 'string' || typeof userAnswer !== 'string') {
    return false;
  }

  const parts = token.split('.');
  if (parts.length !== 2) {
    return false;
  }

  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) {
    return false;
  }

  const expectedSig = signData(encoded);
  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');

  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return false;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as InternalTokenData;

    if (
      typeof decoded.answer !== 'number' ||
      typeof decoded.exp !== 'number' ||
      Date.now() > decoded.exp
    ) {
      return false;
    }

    const parsedAnswer = Number.parseInt(userAnswer.trim(), 10);
    return !Number.isNaN(parsedAnswer) && parsedAnswer === decoded.answer;
  } catch {
    return false;
  }
}
