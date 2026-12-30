import { NextRequest, NextResponse } from "next/server";

import { Project } from "../types";

// Demo rate limit: a fixed window kept in a cookie, because serverless instances don't share memory.
// It shows how a 429 behaves; it is not a security control, since a client can drop the cookie.
const LIMIT = 10;
const WINDOW_SECONDS = 30;
const COOKIE = "api_window";

type Body = Record<string, unknown>;
export type ApiResult = { status?: number; body: Body; headers?: Record<string, string> };

export const errorResult = (status: number, message: string, extra: Body = {}): ApiResult => ({
  status,
  body: { error: { status, message, ...extra } },
});

const readWindow = (req: NextRequest, now: number) => {
  const [start, count] = (req.cookies.get(COOKIE)?.value ?? "").split(".").map(Number);
  const valid =
    Number.isInteger(start) && Number.isInteger(count) && count >= 0 &&
    start <= now && now - start < WINDOW_SECONDS;
  return valid ? { start, count } : { start: now, count: 0 };
};

// Runs a handler behind the rate limit and adds the X-RateLimit headers to whatever it returns.
export const withRateLimit = async (
  req: NextRequest,
  handler: () => ApiResult | Promise<ApiResult>
) => {
  const now = Math.floor(Date.now() / 1000);
  const { start, count } = readWindow(req, now);
  const resetIn = start + WINDOW_SECONDS - now;
  const limited = count >= LIMIT;

  const result = limited
    ? errorResult(429, "Too many requests. Slow down and try again shortly.", { retryAfter: resetIn })
    : await handler();

  const res = NextResponse.json(result.body, { status: result.status ?? 200, headers: result.headers });
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-RateLimit-Limit", String(LIMIT));
  res.headers.set("X-RateLimit-Remaining", String(limited ? 0 : LIMIT - count - 1));
  res.headers.set("X-RateLimit-Reset", String(resetIn));
  if (limited) res.headers.set("Retry-After", String(resetIn));
  else {
    res.cookies.set(COOKIE, `${start}.${count + 1}`, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/api/v1",
      maxAge: resetIn,
    });
  }
  return res;
};

export const toApiProject = (p: Project) => ({
  id: p.id,
  title: p.title,
  description: p.summary ?? p.description,
  tags: p.tags,
  links: {
    source: p.source,
    api: p.apiSource,
    live: p.live,
    playStore: p.playStore,
    demo: p.demo,
  },
});
