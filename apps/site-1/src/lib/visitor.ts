import 'server-only';
import { createHmac } from 'node:crypto';
import { isIP } from 'node:net';
import { headers } from 'next/headers';

/** Vercel's current ipAddress helper uses x-real-ip, set by its proxy. Only
 * that hosting runtime may assert it; arbitrary browser XFF is never forwarded.
 * https://github.com/vercel/vercel/blob/main/packages/functions/src/headers.ts
 */
export async function websiteVisitorId(credential: string): Promise<string | undefined> {
  if (process.env.VERCEL !== '1') return undefined;
  const ip = (await headers()).get('x-real-ip')?.trim();
  if (!ip || ip.includes('%') || !isIP(ip)) return undefined;
  const canonical = isIP(ip) === 6 ? new URL(`http://[${ip}]`).hostname : ip;
  return createHmac('sha256', credential).update(`website-visitor:v1:${canonical}`).digest('hex');
}

/**
 * Where this order is being placed from, for the CRM to keep with the order
 * so staff can spot fake orders: the visitor's IP address and Vercel's
 * country for it. Read from the hosting proxy's own headers on Vercel only,
 * never from anything the browser sends, and never logged.
 */
export async function orderSubmittedFrom(): Promise<{ ip: string; country?: string } | undefined> {
  if (process.env.VERCEL !== '1') return undefined;
  const requestHeaders = await headers();
  const ip = requestHeaders.get('x-real-ip')?.trim();
  if (!ip || ip.includes('%') || !isIP(ip)) return undefined;
  const canonical = isIP(ip) === 6 ? new URL(`http://[${ip}]`).hostname.slice(1, -1) : ip;
  const country = requestHeaders.get('x-vercel-ip-country')?.trim().toUpperCase();
  return { ip: canonical, ...(country && /^[A-Z]{2}$/.test(country) ? { country } : {}) };
}
