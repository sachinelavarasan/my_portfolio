---
title: The sync bug caused by a slow clock
description: In an offline-first app, "the newest edit wins" sounds simple. It breaks as soon as one phone's clock is wrong. Here is how I fixed it in KanakkuKit.
date: 2026-12-30
tags: Offline-first, SQLite, React Native
---

KanakkuKit is my personal finance app. It is local-first: every entry is saved in a database on the phone, and syncing happens later, when there is a network.

That raises a question. If the same entry is edited on two devices, which edit do you keep?

## The simple rule

Each row stores when it was last changed. When two versions meet, the newer one wins.

```ts
const stamp = () => ({ updated_at: Date.now() });
```

This is a common approach, and it works well as long as every device agrees on the time.

## Where it breaks

Phones do not always agree on the time. Say my phone's clock is five minutes slow:

1. At 10:00, I change an amount on my tablet. It is stamped 10:00.
2. My phone syncs and receives that change.
3. At 10:02, I correct the amount on my phone. Its clock says 9:57, so the edit is stamped 9:57.

I made the second edit after seeing the first one, but it has the older stamp. On the next sync it loses, and my correction disappears without any error.

For a finance app, that is about the worst kind of bug. Nothing crashes. A number is just wrong.

## The fix

The phone already knows about the 10:00 version, because it received it. So a new edit should always be stamped later than anything the phone has seen:

```ts
const stamp = () => {
  const now = Math.max(Date.now(), highestSeen + 1);
  highestSeen = now;
  return { updated_at: now, updated_by: deviceId };
};
```

Now the phone's edit is stamped one millisecond after 10:00, and it wins.

When the clocks are right, this behaves exactly like `Date.now()`. It borrows its main idea from hybrid logical clocks, without needing a library.

## Two details that matter

**Ties.** Two edits can carry the same stamp. If each device picked its own winner, they would never agree. So on a tie, the higher device ID wins. It is an arbitrary rule, but every device reaches the same answer.

**Clocks that are far ahead.** If one device thinks it is 2030, every other phone would start stamping its edits in 2030 too. So a stamp more than 30 days ahead is ignored when working out `highestSeen`.

## What it does not solve

If two devices edit the same entry while both are offline, neither has seen the other's change. One edit still replaces the other, and a wrong clock can still decide which.

I accepted that. It only affects the same entry edited in two places before a sync. Two devices adding different entries never lose either one.

## What I took from it

A timestamp tells you what a device's clock said. It does not tell you what happened first. If the order matters, use what the device has already seen, not only what time it thinks it is.
