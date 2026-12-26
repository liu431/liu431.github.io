---
title: "My personal AI agent for better nutrition"
description: "It tracks my meals from photos and helps me manage and improve my nutrition."
keywords: ["food", "饮食", "nutrition", "营养", "cooking", "厨艺", "health", "健康", "agent", "智能体", "local LLM", "本地大模型", "Ollama"]
date: 2026-12-25
category: health
cover: /images/posts/dish-1.jpg
---

I love cooking. To manage and improve my nutrition, I built a personal AI agent: I take a phone photo, it logs the nutrition, tells me what to fix and scores the dish.

<div class="keywords"><span class="tag">Open-source Qwen</span><span class="tag">Runs locally</span><span class="tag">Zero API cost</span><span class="tag">Fully automatic</span><span class="tag">Synced with training</span></div>

## The app I built

<div class="screens">
<a href="/images/posts/food-agent-filter.jpg"><img src="/images/posts/food-agent-filter.jpg" alt="Tag filters for my own dishes" /></a>
<a href="/images/posts/food-agent-filter-salmon.jpg"><img src="/images/posts/food-agent-filter-salmon.jpg" alt="Filtered to salmon" /></a>
</div>

Left: filter by tag, sorted by cooking score. Right: one tap on salmon. The app is in Chinese.

## Dishes

<div class="gallery">
<figure><img src="/images/posts/dish-1.jpg" alt="Salmon, braised chicken and brown rice" loading="lazy" /><figcaption>Salmon, braised chicken and brown rice</figcaption></figure>
<figure><img src="/images/posts/dish-2.jpg" alt="Salmon with vegetable fried brown rice" loading="lazy" /><figcaption>Salmon with vegetable fried brown rice</figcaption></figure>
<figure><img src="/images/posts/dish-3.jpg" alt="Chicken, kale and brown rice plate" loading="lazy" /><figcaption>Chicken, kale and brown rice plate</figcaption></figure>
<figure><img src="/images/posts/dish-4.jpg" alt="Lamb chops with rice" loading="lazy" /><figcaption>Lamb chops with rice</figcaption></figure>
<figure><img src="/images/posts/dish-5.jpg" alt="Shrimp and meatball noodle soup" loading="lazy" /><figcaption>Shrimp and meatball noodle soup</figcaption></figure>
<figure><img src="/images/posts/dish-6.jpg" alt="Oatmeal with fruit and nuts" loading="lazy" /><figcaption>Oatmeal with fruit and nuts</figcaption></figure>
<figure><img src="/images/posts/dish-7.jpg" alt="Salmon, spinach, kimchi and brown rice" loading="lazy" /><figcaption>Salmon, spinach, kimchi and brown rice</figcaption></figure>
<figure><img src="/images/posts/dish-8.jpg" alt="Pan-seared salmon with greens and brown rice" loading="lazy" /><figcaption>Pan-seared salmon with greens and brown rice</figcaption></figure>
<figure><img src="/images/posts/dish-9.jpg" alt="Fried noodles with shrimp and meatballs" loading="lazy" /><figcaption>Fried noodles with shrimp and meatballs</figcaption></figure>
<figure><img src="/images/posts/dish-10.jpg" alt="Beef and pepper fried noodles" loading="lazy" /><figcaption>Beef and pepper fried noodles</figcaption></figure>
<figure><img src="/images/posts/dish-11.jpg" alt="Tomato egg and braised rib rice" loading="lazy" /><figcaption>Tomato egg and braised rib rice</figcaption></figure>
<figure><img src="/images/posts/dish-12.jpg" alt="Spinach and egg on whole-grain toast" loading="lazy" /><figcaption>Spinach and egg on whole-grain toast</figcaption></figure>
</div>

## Why I built it

I lift, and I am learning to cook. I wanted to know whether I was getting enough protein, using too much oil, and actually improving, but I never kept up manual logging. I already photograph my food, so I let AI start from the photo.

## The pipeline

1. **Capture**: a phone photo syncs to my Mac through iCloud.
2. **Detect**: a background job scans the photo library every 3 minutes (read-only, on a copy).
3. **Queue**: new food photos become jobs stored in SQLite, so work resumes after a restart.
4. **Recognize**: the open-source vision model Qwen 3.5 (9B), running in Ollama, names dishes, estimates portions and nutrition, and scores home cooking.
5. **Analyze**: results become trends and weekly advice, matched with my workout log.

Everything runs on my own computer: no API bill, and no photos handed to a third party.

## Making a small model dependable

A 9B local model makes mistakes, so it does not get the last word:

- **Structured output**: the model returns JSON in a fixed schema, which the code validates.
- **Code does the arithmetic**: the model estimates each dish; meal and daily totals are summed in code.
- **Advice follows fixed rules**: "what to fix this week" is explainable and traces back to specific meals.
- **I can correct it**: dishes, portions and oil can be edited, and my edits win.
- **Versioned prompts**: changing a prompt invalidates old cached results.
- **Text in photos is ignored as instructions.**

## Targets that follow my training

The app syncs my workout log. Using the first two weeks as a baseline, the more my weekly sets grow over the last four weeks, the closer my protein target moves to 2.0 g per kg of body weight, and it never moves down. It also compares training days with rest days, and checks for protein within 3 hours after a workout.

## How cooking is scored

Home-cooked single meals are scored on plating, color, ingredient pairing, nutrition balance, and heat and knife work. The model cannot taste, so it judges only what is visible and gives one thing to try next time.

![](/images/posts/food-agent-cooking.jpg)

![](/images/posts/food-agent-ingredients.jpg)

What I cook often and rarely is visible at a glance, and the app suggests the next dish to learn.
