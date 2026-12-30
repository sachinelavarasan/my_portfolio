---
title: How the rate limiter on my portfolio works
description: My portfolio has a real REST API with a rate limit you can trigger yourself. Here is how it works, and what it does not protect against.
date: 2026-12-30
tags: API, Next.js, TypeScript
---

My portfolio has an [API playground](/#playground). It calls a real REST API, and if you send more than ten requests in 30 seconds, you get a real `429 Too Many Requests`.

## The problem

The simplest rate limiter keeps a counter in memory. That works on one long-running server.

This site runs on serverless functions. Each instance has its own memory, and an instance can disappear at any time. Two requests from the same visitor may land on two instances, and each one would count from zero.

The usual answer is a shared store such as Redis. For a demo on a portfolio, I did not want to run and pay for one.

## Keeping the count in a cookie

Instead, the visitor's browser carries the count. The cookie holds two numbers: when the window started, and how many requests were made in it.

```ts
const LIMIT = 10;
const WINDOW_SECONDS = 30;

const limited = count >= LIMIT;
const resetIn = start + WINDOW_SECONDS - now;
```

If the window has passed or the cookie looks wrong, a new window starts. Otherwise the count goes up by one.

## Telling the client what is happening

A good limit is one the client can plan around, so every response includes:

- `X-RateLimit-Limit`: how many requests are allowed
- `X-RateLimit-Remaining`: how many are left
- `X-RateLimit-Reset`: seconds until the window restarts

A `429` also sends `Retry-After`. The playground reads it to show a countdown.

## What it does not do

This is a demo, not a security control. Anyone can delete the cookie and start again.

To protect a real API, I would keep the count on the server, in a shared store, and tie it to a user or an API key.
