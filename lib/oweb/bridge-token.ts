import {createHmac, timingSafeEqual} from 'node:crypto';

const TTL_MS = 60_000;

type BridgePayload = {
  email: string;
  exp: number;
};

function secret(): string {
  const s = process.env.NEXTAUTH_SECRET || process.env.SECRET;
  if (!s) {
    throw new Error('sso_not_configured');
  }
  return s;
}

function sign(email: string, exp: number): string {
  return createHmac('sha256', secret())
    .update(`${email}:${exp}`)
    .digest('hex');
}

export function createOwebBridgeToken(email: string): string {
  const exp = Date.now() + TTL_MS;
  const mac = sign(email, exp);
  return Buffer.from(JSON.stringify({email, exp, mac}), 'utf8').toString(
    'base64url',
  );
}

export function verifyOwebBridgeToken(
  token: string,
  expectedEmail: string,
): boolean {
  try {
    const raw = JSON.parse(
      Buffer.from(token, 'base64url').toString('utf8'),
    ) as BridgePayload & {mac?: string};
    if (!raw.email || !raw.exp || !raw.mac) {
      return false;
    }
    if (raw.email !== expectedEmail || Date.now() > raw.exp) {
      return false;
    }
    const expected = sign(raw.email, raw.exp);
    const a = Buffer.from(raw.mac);
    const b = Buffer.from(expected);
    return a.length === b.length && timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export function emailFromAccessToken(accessToken: string): string | null {
  try {
    const [, payload] = accessToken.split('.');
    if (!payload) {
      return null;
    }
    const json = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8'),
    ) as {email?: string};
    return typeof json.email === 'string' ? json.email : null;
  } catch {
    return null;
  }
}