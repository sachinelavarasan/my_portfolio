---
title: Treat AI output like user input
description: Thrumwell estimates calories from a photo of your meal. Here is how its NestJS gateway checks what the model returns before anyone sees it.
date: 2026-12-30
tags: NestJS, Gemini, Zod
---

Thrumwell is my nutrition tracker. You take a photo of a meal, and Google's Gemini model estimates the food, the portions and the calories.

Getting an answer from the model was the easy part. The harder question was what to do when the answer is wrong, incomplete or not even valid JSON.

## A small service in the middle

The app never calls Gemini directly. If it did, the API key would have to ship inside the app, where anyone could extract it.

Instead, the app calls a small NestJS service that holds the key. It has no database and no accounts, and it does not store photos. That service is also the right place to check the model's answers.

## Ask for a shape, then check it anyway

Gemini can be told to reply with JSON that follows a schema. That helps a lot, but I still validate every reply with Zod:

```ts
const item = z.object({
  name: z.string().trim().min(1).max(120),
  grams: z.number().min(0).max(3000),
  confidence: z.number().min(0).max(1),
  calories: z.number().min(0).max(5000),
});
```

The limits do as much work as the types. A reply that says a sandwich has 90,000 calories is perfectly valid JSON. It is still not something I want to save to someone's food diary.

## Retry once, then stop

If a reply fails validation, the service asks one more time with a stricter instruction. If that fails too, it gives up:

```ts
for (let attempt = 0; attempt < 2; attempt++) {
  const reply = await askModel(attempt === 0 ? prompt : stricterPrompt);
  const parsed = schema.safeParse(toJson(reply));
  if (parsed.success) return parsed.data;
}
throw new UnprocessableEntityException();
```

One retry is a deliberate limit. Each attempt costs money and makes the user wait.

The two kinds of failure also get different errors:

- `422` means the model answered, but the answer was not usable. Try another photo, or enter the food yourself.
- `503` means the model could not be reached. Try again shortly.

## Say when it is a guess

Every item comes back with a confidence score. If any item is below 0.5, the whole result is marked as low confidence, even if the model did not say so itself.

## Do the maths yourself

If the user corrects a portion from 150 g to 200 g, the app does not ask the model again. It scales the numbers:

```ts
const factor = newGrams / item.grams;
const calories = Math.round(item.calories * factor);
```

This is instant and free, and it gives the same result every time.

## What I took from it

I treat a model's reply like a form submitted by a stranger. Check the shape, check the limits, and have a plan for when it fails. The model does the part that only a model can do, and ordinary code does the rest.
