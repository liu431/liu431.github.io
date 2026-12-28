---
title: "My personal AI agent for better nutrition"
description: "It tracks my meals from photos and helps me manage and improve my nutrition."
keywords: ["food", "饮食", "nutrition", "营养", "cooking", "厨艺", "health", "健康", "agent", "智能体", "local LLM", "本地大模型", "Ollama"]
date: 2026-12-25
category: health
cover: /images/posts/dish-1.jpg
---

I love cooking, and I take my training seriously. The longer I train, the clearer it gets that food and workouts are one subject, yet I could not tell by feel whether I was getting enough protein or using too much oil that week. I tried logging meals by hand and did not keep it up. I do photograph what I eat, though, so I built my own AI nutrition agent that starts from that photo.

<div class="keywords"><span class="tag">Open-source Qwen</span><span class="tag">Runs locally</span><span class="tag">Zero API cost</span><span class="tag">Fully automatic</span><span class="tag">Synced with training</span></div>

## From my table

Food first. These are my favorite plates. Filter by protein or meal, and tap one to see its nutrition and the scores the app gave it.

<div class="fl" data-food="dishes"></div>

## After the photo

Taking the photo is my only job. It syncs through iCloud to my Mac at home, where a background job looks for new food photos every 3 minutes and queues them for Qwen, an open-source vision model running locally in Ollama. It names the dishes and estimates portions and nutrition. Progress is saved, so a restart does not lose work.

I wanted it to run on my own computer. Photos of my meals are personal, and I would rather not send them to someone else's server. It also means no API bill.

## A small model gets things wrong, so it does not get the last word

A local model will misread a dish or a portion. My answer is to divide the work:

- **The model looks**: it returns each dish in a fixed format, which code validates before saving.
- **Code counts**: meal and daily totals are summed in code.
- **Rules advise**: "what to fix this week" follows written rules and traces back to specific meals.
- **I decide**: I can correct dishes, portions and oil, and my edits win.

Any text inside a photo is treated as part of the picture, never as an instruction. Meals I forgot to shoot are filled in from my usual average for that meal and shown in grey, so measured and estimated are easy to tell apart.

My main takeaway: most of the work of making AI useful happens around the model. Once it is clear what the model does, what code does and how mistakes get fixed, a 9B model is good enough for daily use.

## Training data arrives on its own

I log strength training in Xunji, a Chinese workout app. Every 30 minutes my app pulls in workouts, body weight and body fat, read-only, so I never copy anything across.

My protein target follows the training. Taking the first two weeks of records as a baseline, it looks at how much my weekly sets have grown over the last four weeks: the more I train, the closer the target moves to 2.0 g per kg of body weight. It only goes up, so one light week does not lower the bar.

It also checks two things for me: whether I really eat better on training days than on rest days, and whether the meal within 3 hours after a workout had enough protein.

## The cooking keeps getting better too

Hitting the numbers is the floor. I also want the food to look and taste good.

Home-cooked single meals are scored on plating, color, ingredient pairing, nutrition balance, and heat and knife work, with one thing to try next time. The model cannot taste, so it judges only what it can see. Flavor is my call.

<div class="fl" data-food="cooking"></div>

It also tracks what I cook often and what I rarely touch. A seafood I have never made or a cuisine I have not tried becomes the next suggestion. When protein or vegetables run low, it picks dishes with video recipes from a list I put together.

<div class="fl" data-food="ingredients"></div>

<script src="/js/food-lab.js" defer></script>

What I enjoy most is that two things I love now feed each other: the code tells me more about what I eat, and the cooking keeps handing me new engineering problems.
