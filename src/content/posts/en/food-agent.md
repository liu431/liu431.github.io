---
title: "My personal AI agent for better nutrition"
description: "I cook and take a photo. AI works out the nutrition, tracks the trends and helps me cook better."
keywords: ["food", "饮食", "nutrition", "营养", "cooking", "厨艺", "health", "健康", "agent", "智能体", "local LLM", "本地大模型", "Ollama"]
date: 2026-12-25
category: health
cover: /images/posts/dish-1.jpg
---

I love to cook, and I work out regularly. After a while I ran into a practical problem: I knew exactly how much I had trained, but I was guessing at how much I had eaten. Was that enough protein today? Too much oil this week? I could not say.

I tried logging meals by hand. It was too much work and I did not keep it up. But I have always taken a photo when the food is ready, so I started there: I take the photo and AI does the rest. That became my nutrition agent.

<div class="keywords"><span class="tag">Open-source Qwen</span><span class="tag">Runs locally</span><span class="tag">Zero API cost</span><span class="tag">Automatic photo sync</span><span class="tag">Synced with training</span></div>

## Try it

This is a demo modeled on the app I use, and you can click around in it. The data comes from my real records. I cooked every dish, and picked the better-looking photos.

Open a dish to see its nutrition, its scores and how to make it better next time. The other tabs show how I have been eating over the past month and how my cooking is doing.

<div class="ap" data-food="app"></div>

## I take the photo, it does the work

Photos sync from my phone to my Mac at home. Every 3 minutes the app checks for new ones and hands them to Qwen, an open-source vision model. It names the dishes and estimates the portions, and the app works out calories, protein, fat and carbs. I do not have to touch anything.

The model runs on that same Mac, which I wanted from the start. Photos of every meal add up to a picture of someone's life, and I would rather not send mine to someone else's server. It also means no API bill, however many photos I take.

## Trusting a small model that makes mistakes

I use a small 9B model, and it often gets a dish or a portion wrong. Before reaching for a bigger one, I divided up the work:

- **The model only looks**: what is on the plate, and roughly how much.
- **Code does the math**: meal and daily totals are added up by the program.
- **Advice follows rules**: if it says I ate too much fried food this week, it has to point to the meals.
- **I have the last word**: when it is wrong I fix it, and my correction sticks.

When I forget to take a photo, it fills in my usual average for that meal and shows it in grey, so an estimate never passes for a record.

This was my biggest lesson from the project. For AI to help in daily life, the model only has to be good enough. The thought goes into which step to give it, and what happens when it is wrong.

## Training more means eating enough

I log strength training in Xunji, a Chinese workout app. Every half hour my app syncs workouts, weight and body fat, so I never copy anything over.

That lets my protein target follow my training. When the last four weeks are heavier than when I started logging, the target moves up, gradually approaching 2.0 g per kg of body weight. One light week does not bring it back down.

It also watches two things I tend to miss: whether I eat better on training days than on rest days, and whether the meal within 3 hours of a workout has enough protein.

## Healthy, and good-looking too

Once the nutrition is right, I want the food to look and taste better.

For meals I cook for myself at home, it scores plating, color, pairing, nutrition balance, and heat and knife work, then gives me one tip for next time, such as "dry the fish before searing so it does not stick." It cannot taste anything, so flavor is still up to me.

It also remembers what I cook often and what I rarely touch. Lately it has suggested scallops, to practice a good sear, and Mexican food, to practice making salsa. If I am short on vegetables one week, it picks a few dishes from recipes I have saved, along with the videos.

At first I only wanted to know whether I was getting enough protein. Along the way, coding, training and cooking, three things I enjoy, became connected. Looking after my health and making each meal with care were already a pleasure. With AI, I have a clearer view of how I am doing.

<script src="/js/food-lab.js" defer></script>
